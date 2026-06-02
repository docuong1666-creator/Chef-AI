# Chef AI 🍳

A React app that suggests recipes based on ingredients you have on hand, powered by Meta's Llama AI via Hugging Face.

## Features

- Add ingredients you have available
- Get AI-generated recipe suggestions
- Recipes rendered in clean, readable markdown

## Getting Started

### Prerequisites

- Node.js installed
- A free [Hugging Face](https://huggingface.co) account and API token

### Installation

1. Clone the repository

```bash
git clone https://github.com/your-username/chef-ai.git
cd chef-ai
```

2. Install dependencies

```bash
npm install
```

3. Create a `.env` file in the root of the project

```bash
cp .env.example .env
```

4. Add your Hugging Face API token to `.env`

```
VITE_HF_ACCESS_TOKEN=your_token_here
```

5. Run the development server

```bash
npm run dev
```

## Getting a Hugging Face API Token

1. Go to [huggingface.co](https://huggingface.co) and create a free account
2. Click your avatar → **Settings** → **Access Tokens**
3. Create a new token and copy it into your `.env` file

## Tech Stack

- React
- Vite
- Hugging Face Inference API (meta-llama/Llama-3.3-70B-Instruct)
- react-markdown
