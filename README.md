# ThreadSense

Classifies a clothing photo as reusable, redesignable, or recyclable, then suggests a resale range from the fabric and trend inputs. The backend is FastAPI and a ResNet18 checkpoint in `cloth_classifier.pt`. The frontend is a Vite app. Optional OpenAI pricing is described in `GPT_SETUP.md`.

## Run

Backend:

```bash
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
cd backend
python main.py
```

On Windows, activate with `.venv\Scripts\activate` and copy the env file with `copy .env.example .env`. The API listens on port 8000. Leave `OPENAI_API_KEY` empty unless you want the GPT pricing path.

Frontend, from `frontend/`:

```bash
npm install
npm run dev
```

`node_modules` is not part of the repository. The checkpoint and `dataset/` images are.

## License

MIT. See `LICENSE`.
