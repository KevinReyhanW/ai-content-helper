
# AI Content Helper

This is a [Next.js](https://nextjs.org) project that helps you summarize or expand text using AI. The app provides a simple UI for entering text and generating results via API.

## Features

- Summarize any text or idea.
- Expand a short idea into a full paragraph.
- Clean, modern UI with two main actions: **Summarize** and **Generate Paragraph**.

## Setup Instructions

Before running the app, you need to set up your API secret key for the AI provider (such as OpenAI or similar). This is required for the `/api/generate` endpoint to work.

1. Create a `.env.local` file in the project root:

	```bash
	touch .env.local
	```

2. Add your API key to `.env.local`:

	```env
	OPENAI_API_KEY=your_openai_api_key_here
	```

	Replace `your_openai_api_key_here` with your actual secret key.

3. (Optional) Add other environment variables if your API requires them.

## Running the App

Start the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## How to Use

1. Enter your text or idea in the textarea.
2. Click **Summarize** to get a concise summary, or **Generate Paragraph** to expand your idea.
3. The output will appear below the buttons.

## Configuration Notes

- Make sure your API key is valid and has enough quota.
- If you encounter errors, check your `.env.local` and server logs.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
