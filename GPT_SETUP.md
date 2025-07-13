# 🤖 GPT-Powered Dynamic Pricing Setup

## Overview
ThreadSense now uses OpenAI's GPT API to provide intelligent, dynamic pricing for clothing items based on:
- Visual analysis of the item
- Current market trends
- Fabric quality and condition
- Brand recognition
- Seasonal factors
- Geographic market variations

## Setup Instructions

### 1. Get OpenAI API Key
1. Go to [OpenAI Platform](https://platform.openai.com/)
2. Sign up or log in
3. Navigate to "API Keys" section
4. Create a new API key
5. Copy the key (starts with `sk-`)

### 2. Configure Environment
1. Open the `.env` file in your project root
2. Replace `your_openai_api_key_here` with your actual API key:
   ```
   OPENAI_API_KEY=sk-your-actual-api-key-here
   OPENAI_MODEL=gpt-4o-mini
   ```

### 3. Install Dependencies
```bash
pip install openai python-dotenv
```

### 4. Restart Backend
```bash
cd backend
python main.py
```

## How It Works

### Smart Pricing Logic
1. **Image Analysis**: GPT analyzes the uploaded image for:
   - Visual condition and quality
   - Brand identification
   - Style and design elements
   - Fabric appearance

2. **Market Intelligence**: Considers:
   - Current fashion trends
   - Seasonal demand
   - Target market (thrift, upcycling, etc.)
   - Geographic pricing variations

3. **Dynamic Pricing**: Provides:
   - Realistic price ranges
   - Detailed reasoning
   - Market factors considered
   - Confidence scores

### Fallback System
- If GPT API is unavailable, uses sophisticated fallback logic
- Maintains functionality even without API key
- Seamless transition between AI and rule-based pricing

## Features

### ✅ AI-Powered Analysis
- Visual condition assessment
- Brand recognition
- Style trend analysis
- Quality evaluation

### ✅ Market Intelligence
- Real-time trend consideration
- Seasonal adjustments
- Geographic market awareness
- Target audience optimization

### ✅ Transparent Reasoning
- Detailed pricing explanations
- Market factors breakdown
- Confidence scoring
- Educational insights

### ✅ Cost Optimization
- Uses GPT-4o-mini for cost efficiency
- Fallback to rule-based pricing
- No API calls when not needed

## Example Output

```json
{
  "min_price": 25.00,
  "max_price": 45.00,
  "reasoning": "High-quality cotton fabric in excellent condition with trendy design elements. Brand appears to be mid-tier with good resale value.",
  "market_factors": [
    "Current cotton trend",
    "Good condition",
    "Trendy design",
    "Mid-tier brand"
  ],
  "confidence": 0.85
}
```

## Troubleshooting

### API Key Issues
- Ensure API key is valid and has credits
- Check `.env` file format (no spaces around `=`)
- Verify API key starts with `sk-`

### Rate Limits
- GPT-4o-mini has generous rate limits
- Fallback system handles temporary outages
- Consider upgrading for high-volume usage

### Image Issues
- Ensure images are clear and well-lit
- JPEG format recommended
- Maximum 20MB file size

## Cost Considerations

- GPT-4o-mini: ~$0.0025 per 1K tokens
- Typical pricing request: ~500-800 tokens
- Cost per classification: ~$0.001-0.002
- Very cost-effective for most use cases

## Security

- API key stored in `.env` file (not committed to git)
- No sensitive data sent to OpenAI
- Images processed securely
- Fallback system ensures privacy 