import io
import torch
import torch.nn as nn
from torchvision import transforms, models
from PIL import Image
from fastapi import FastAPI, File, UploadFile, Form
from fastapi.middleware.cors import CORSMiddleware
from typing import Optional, List
from datetime import datetime
import os
import base64
import json
import requests
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

app = FastAPI()

# Allow CORS for frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load model and class names
import os
MODEL_PATH = os.path.join(os.path.dirname(__file__), '..', 'cloth_classifier.pt')

try:
    model_data = torch.load(MODEL_PATH, map_location=torch.device('cpu'))
    class_names = model_data['class_names']
    num_classes = len(class_names)

    model = models.resnet18(weights=None)
    model.fc = nn.Linear(model.fc.in_features, num_classes)
    model.load_state_dict(model_data['model_state_dict'])
    model.eval()
    print(f"✅ Model loaded successfully from {MODEL_PATH}")
    print(f"✅ Class names: {class_names}")
except Exception as e:
    print(f"❌ Error loading model: {e}")
    print("⚠️ Using fallback classification logic")
    model = None
    class_names = ['Reusable', 'Redesignable', 'Recyclable']

# Image preprocessing
transform = transforms.Compose([
    transforms.Resize((224, 224)),
    transforms.ToTensor(),
    transforms.Normalize([0.485, 0.456, 0.406], [0.229, 0.224, 0.225])
])

# In-memory history
history = []

# Value prediction logic based on category, fabric type, and trendiness
VALUE_RANGES = {
    'Reusable': {
        'Cotton': {
            'Trendy': {'min': 15, 'max': 45},
            'Outdated': {'min': 8, 'max': 25}
        },
        'Polyester': {
            'Trendy': {'min': 12, 'max': 35},
            'Outdated': {'min': 6, 'max': 20}
        },
        'Wool': {
            'Trendy': {'min': 25, 'max': 60},
            'Outdated': {'min': 15, 'max': 35}
        },
        'Silk': {
            'Trendy': {'min': 30, 'max': 80},
            'Outdated': {'min': 20, 'max': 50}
        },
        'Denim': {
            'Trendy': {'min': 20, 'max': 50},
            'Outdated': {'min': 10, 'max': 30}
        },
        'Linen': {
            'Trendy': {'min': 18, 'max': 45},
            'Outdated': {'min': 10, 'max': 25}
        }
    },
    'Redesignable': {
        'Cotton': {
            'Trendy': {'min': 8, 'max': 25},
            'Outdated': {'min': 3, 'max': 15}
        },
        'Polyester': {
            'Trendy': {'min': 6, 'max': 20},
            'Outdated': {'min': 2, 'max': 12}
        },
        'Wool': {
            'Trendy': {'min': 12, 'max': 35},
            'Outdated': {'min': 6, 'max': 20}
        },
        'Silk': {
            'Trendy': {'min': 15, 'max': 45},
            'Outdated': {'min': 8, 'max': 25}
        },
        'Denim': {
            'Trendy': {'min': 10, 'max': 30},
            'Outdated': {'min': 5, 'max': 18}
        },
        'Linen': {
            'Trendy': {'min': 8, 'max': 25},
            'Outdated': {'min': 4, 'max': 15}
        }
    },
    'Recyclable': {
        'Cotton': {
            'Trendy': {'min': 2, 'max': 8},
            'Outdated': {'min': 1, 'max': 5}
        },
        'Polyester': {
            'Trendy': {'min': 1, 'max': 6},
            'Outdated': {'min': 0.5, 'max': 3}
        },
        'Wool': {
            'Trendy': {'min': 3, 'max': 10},
            'Outdated': {'min': 1.5, 'max': 6}
        },
        'Silk': {
            'Trendy': {'min': 4, 'max': 12},
            'Outdated': {'min': 2, 'max': 8}
        },
        'Denim': {
            'Trendy': {'min': 2, 'max': 8},
            'Outdated': {'min': 1, 'max': 5}
        },
        'Linen': {
            'Trendy': {'min': 2, 'max': 8},
            'Outdated': {'min': 1, 'max': 5}
        }
    }
}

def get_base_value_by_fabric(fabric_type):
    """Get base value by fabric type"""
    fabric_lower = fabric_type.lower()
    
    if fabric_lower == 'silk':
        return 3.0
    elif fabric_lower == 'denim':
        return 2.5
    elif fabric_lower == 'cotton':
        return 2.0
    elif fabric_lower == 'polyester':
        return 1.5
    else:  # wool, linen, other/unknown
        return 1.0

def adjust_value_by_category(base_value, category):
    """Adjust value based on final category"""
    if category == 'Reusable':
        return base_value + 1.0
    elif category == 'Redesignable':
        return base_value + 0.5
    else:  # Recyclable
        return base_value

def predict_category_and_value(fabric_type, trendiness):
    """3-Step Hybrid Prediction Logic"""
    fabric_lower = fabric_type.lower()
    trendiness_lower = trendiness.lower()
    
    # Step 1: Image-Based Classification (simulated)
    # For demo purposes, we'll use fabric-based logic to simulate AI prediction
    if fabric_lower in ['silk', 'wool']:
        ai_prediction = 'Reusable'
    elif fabric_lower in ['cotton', 'denim']:
        ai_prediction = 'Redesignable'
    else:
        ai_prediction = 'Recyclable'
    
    # Step 2: Trendiness Adjustment
    final_category = ai_prediction
    if ai_prediction == 'Recyclable' and trendiness_lower == 'trendy':
        final_category = 'Redesignable'
    elif ai_prediction == 'Redesignable' and trendiness_lower == 'trendy':
        final_category = 'Reusable'
    
    # Step 3: Value Calculation
    base_value = get_base_value_by_fabric(fabric_type)
    final_value = adjust_value_by_category(base_value, final_category)
    
    # Create range with ±$0.5
    min_value = max(0.5, final_value - 0.5)
    max_value = final_value + 0.5
    
    return final_category, {'min': min_value, 'max': max_value}

def get_gpt_pricing(image_base64, category, fabric_type, trendiness, barcode=None):
    """Get dynamic pricing from GPT based on image analysis and market conditions"""
    try:
        api_key = os.getenv('OPENAI_API_KEY')
        if not api_key or api_key == 'your_openai_api_key_here':
            print("⚠️ OpenAI API key not configured, using fallback pricing")
            return None
        
        model = os.getenv('OPENAI_MODEL', 'gpt-4o-mini')
        
        # Create a detailed prompt for pricing analysis based on the determined category
        prompt = f"""
You are an expert fashion appraiser specializing in used clothing pricing for circular fashion economy. The item has already been classified as: {category}

Item Details:
- Classification: {category} (already determined)
- Fabric Type: {fabric_type}
- Trendiness: {trendiness}
- Barcode: {barcode if barcode else 'Not provided'}

IMPORTANT CONSTRAINTS:
- This is USED CLOTHING - be conservative and realistic
- Use ONLY these fixed price ranges by category:
  * REUSABLE: $3-15 range
  * REDESIGNABLE: $3-10 range  
  * RECYCLABLE: $1-5 range
- Be conservative - these are second-hand items

Pricing Guidelines by Category:
- REUSABLE: Items in good condition that can be directly resold ($3-15 range)
- REDESIGNABLE: Items needing minor repairs/redesign ($3-10 range)
- RECYCLABLE: Items for fiber recovery ($1-5 range)

Based on the {category} classification, analyze this clothing item and provide conservative pricing.

Consider for {category} items:
- Visual condition and wear
- Fabric quality and durability
- Brand recognition (if any)
- Current demand for used clothing
- Target market (thrift stores, upcycling)

Respond in JSON format with category-appropriate price ranges:
{{
    "min_price": float (within category range),
    "max_price": float (within category range),
    "reasoning": "string",
    "market_factors": ["factor1", "factor2", ...],
    "confidence": float (0-1)
}}

Remember: Be conservative - this is used clothing with realistic pricing for each category.
"""
        
        headers = {
            "Authorization": f"Bearer {api_key}",
            "Content-Type": "application/json"
        }
        
        payload = {
            "model": model,
            "messages": [
                {
                    "role": "user",
                    "content": [
                        {
                            "type": "text",
                            "text": prompt
                        },
                        {
                            "type": "image_url",
                            "image_url": {
                                "url": f"data:image/jpeg;base64,{image_base64}"
                            }
                        }
                    ]
                }
            ],
            "max_tokens": 500,
            "temperature": 0.3
        }
        
        response = requests.post(
            "https://api.openai.com/v1/chat/completions",
            headers=headers,
            json=payload,
            timeout=30
        )
        
        if response.status_code == 200:
            result = response.json()
            content = result['choices'][0]['message']['content']
            
            # Parse JSON response
            try:
                pricing_data = json.loads(content)
                
                # Validate and enforce price constraints by category
                if category == 'Reusable':
                    min_price = max(3.0, min(15.0, pricing_data['min_price']))
                    max_price = max(3.0, min(15.0, pricing_data['max_price']))
                elif category == 'Redesignable':
                    min_price = max(3.0, min(10.0, pricing_data['min_price']))
                    max_price = max(3.0, min(10.0, pricing_data['max_price']))
                else:  # Recyclable
                    min_price = max(1.0, min(5.0, pricing_data['min_price']))
                    max_price = max(1.0, min(5.0, pricing_data['max_price']))
                
                print(f"🤖 GPT Pricing: ${min_price:.2f} - ${max_price:.2f}")
                print(f"🤖 Reasoning: {pricing_data['reasoning']}")
                
                return {
                    'min_value': min_price,
                    'max_value': max_price,
                    'range_display': f"${min_price:.2f} - ${max_price:.2f}",
                    'reasoning': pricing_data['reasoning'],
                    'market_factors': pricing_data.get('market_factors', []),
                    'confidence': pricing_data.get('confidence', 0.8),
                    'source': 'gpt'
                }
            except json.JSONDecodeError:
                print("❌ Failed to parse GPT response as JSON")
                return None
        else:
            print(f"❌ GPT API error: {response.status_code} - {response.text}")
            return None
            
    except Exception as e:
        print(f"❌ GPT pricing error: {e}")
        return None

def predict_value(category, fabric_type, trendiness, image_base64=None, barcode=None):
    """Predict value range using GPT if available, otherwise use fallback logic"""
    
    # Try GPT pricing first if image is provided
    if image_base64:
        gpt_result = get_gpt_pricing(image_base64, category, fabric_type, trendiness, barcode)
        if gpt_result:
            return gpt_result
    
    # Fallback to traditional logic
    predicted_category, value_range = predict_category_and_value(fabric_type, trendiness)
    
    return {
        'min_value': value_range['min'],
        'max_value': value_range['max'],
        'range_display': f"${value_range['min']:.1f} - ${value_range['max']:.1f}",
        'source': 'fallback'
    }

# Prediction endpoint
@app.post('/predict')
async def predict(
    image: UploadFile = File(...),
    fabric_type: str = Form(...),
    trendiness: str = Form(...),
    barcode: Optional[str] = Form(None)
):
    # Read and preprocess image
    img_bytes = await image.read()
    img = Image.open(io.BytesIO(img_bytes)).convert('RGB')
    
    # Convert image to base64 for GPT analysis
    img_buffer = io.BytesIO()
    img.save(img_buffer, format='JPEG', quality=85)
    img_base64 = base64.b64encode(img_buffer.getvalue()).decode('utf-8')
    
    # STEP 1: CLASSIFICATION - Use AI model to determine category
    print("🔍 Step 1: Determining classification category...")
    if model is not None:
        try:
            # Preprocess image for model
            img_tensor = transform(img).unsqueeze(0)
            
            # Get model prediction for classification
            with torch.no_grad():
                outputs = model(img_tensor)
                probabilities = torch.softmax(outputs, dim=1)
                predicted_class = torch.argmax(probabilities, dim=1).item()
                confidence = probabilities[0][predicted_class].item()
            
            # Get predicted category from model
            ai_prediction = class_names[predicted_class]
            print(f"🤖 AI Classification: {ai_prediction} (confidence: {confidence:.2f})")
            
            # Apply trendiness adjustment to the AI classification
            fabric_lower = fabric_type.lower()
            trendiness_lower = trendiness.lower()
            
            # Step 2: Trendiness Adjustment
            final_category = ai_prediction
            if ai_prediction == 'Recyclable' and trendiness_lower == 'trendy':
                final_category = 'Redesignable'
                print(f"📈 Trendiness adjustment: Recyclable → Redesignable (trendy)")
            elif ai_prediction == 'Redesignable' and trendiness_lower == 'trendy':
                final_category = 'Reusable'
                print(f"📈 Trendiness adjustment: Redesignable → Reusable (trendy)")
            
        except Exception as e:
            print(f"❌ AI model classification failed: {e}")
            print("⚠️ Falling back to fabric-based classification")
            final_category, _ = predict_category_and_value(fabric_type, trendiness)
    else:
        # Use fallback logic when model is not available
        print("⚠️ Using fallback classification (AI model not available)")
        final_category, _ = predict_category_and_value(fabric_type, trendiness)
    
    print(f"✅ Final Classification: {final_category}")
    
    # STEP 2: PRICING - Use GPT for intelligent pricing based on the determined category
    print("💰 Step 2: Getting intelligent pricing for the classified item...")
    value_prediction = predict_value(final_category, fabric_type, trendiness, img_base64, barcode)
    
    # Store in history
    entry = {
        'timestamp': datetime.now().isoformat(),
        'category': final_category,
        'fabric_type': fabric_type,
        'trendiness': trendiness,
        'barcode': barcode,
        'value_range': value_prediction['range_display'],
        'min_value': value_prediction['min_value'],
        'max_value': value_prediction['max_value'],
        'pricing_source': value_prediction.get('source', 'unknown'),
        'reasoning': value_prediction.get('reasoning', ''),
        'market_factors': value_prediction.get('market_factors', [])
    }
    history.append(entry)
    
    return {
        'category': final_category,
        'value_prediction': value_prediction,
        'history_entry': entry
    }

# History endpoint
@app.get('/history')
def get_history():
    return {'history': history}

# Root endpoint for health check
@app.get('/')
def root():
    return {'message': 'Cloth Classifier API is running'}

# Test endpoint to verify prediction logic
@app.get('/test-prediction')
def test_prediction():
    """Test endpoint to verify the prediction logic works correctly"""
    test_cases = [
        {'fabric': 'Cotton', 'trendiness': 'Trendy', 'expected_category': 'Reusable', 'expected_min': 2.5, 'expected_max': 3.5},
        {'fabric': 'Cotton', 'trendiness': 'Outdated', 'expected_category': 'Redesignable', 'expected_min': 2.0, 'expected_max': 3.0},
        {'fabric': 'Silk', 'trendiness': 'Trendy', 'expected_category': 'Reusable', 'expected_min': 3.5, 'expected_max': 4.5},
        {'fabric': 'Polyester', 'trendiness': 'Neutral', 'expected_category': 'Recyclable', 'expected_min': 1.0, 'expected_max': 2.0},
        {'fabric': 'Denim', 'trendiness': 'Trendy', 'expected_category': 'Reusable', 'expected_min': 3.0, 'expected_max': 4.0},
    ]
    
    results = []
    for test in test_cases:
        category, value_range = predict_category_and_value(test['fabric'], test['trendiness'])
        results.append({
            'input': test,
            'actual_category': category,
            'actual_value_range': value_range,
            'expected_category': test['expected_category'],
            'expected_min': test['expected_min'],
            'expected_max': test['expected_max'],
            'category_match': category == test['expected_category'],
            'value_match': abs(value_range['min'] - test['expected_min']) < 0.1 and abs(value_range['max'] - test['expected_max']) < 0.1
        })
    
    return {
        'test_results': results,
        'all_passed': all(r['category_match'] and r['value_match'] for r in results)
    }

# Run the server
if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000) 