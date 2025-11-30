import { streamText } from "ai"; // Import streamText, not generateText
import { openai } from "@ai-sdk/openai";
import { NextResponse } from "next/server"; // Keep NextResponse for error handling

// The edge runtime is perfect for streaming responses
export const runtime = "edge";

export async function POST() {
  // 1. **Environment Check** (Good practice, keep this)
  if (!process.env.OPENAI_API_KEY) {
    return NextResponse.json(
      { error: "OPENAI_API_KEY is missing in environment variables" },
      { status: 500 }
    );
  }

  // 2. **Define Prompt** (Keep the detailed prompt)
  const prompt =
    "Create a list of three open-ended and engaging questions formatted as a single string. Each question should be separated by '||'. These questions are for an anonymous social messaging platform, like Qooh.me, and should be suitable for a diverse audience. Avoid personal or sensitive topics, focusing instead on universal themes that encourage friendly interaction. For example, your output should be structured like this: 'What’s a hobby you’ve recently started?||If you could have dinner with any historical figure, who would it be?||What’s a simple thing that makes you happy?'. Ensure the questions are intriguing, foster curiosity, and contribute to a positive and welcoming conversational environment.";

  try {
    // 3. **Use streamText for Streaming**
    // This is the AI SDK v5 way to stream the response.
    const result = await streamText({
      // Use a modern chat model, like 'gpt-4o-mini', for better instruction following.
      // 'gpt-3.5-turbo-instruct' is an older completions model.
      model: openai("gpt-4o-mini"),
      prompt,
      maxOutputTokens: 400, // Correct v5 property name
      temperature: 0.9,
    });

    // 4. **Return the Streamable Response**
    // toTextStreamResponse() converts the result into the correct Next.js Response object
    // for streaming text, handling all the necessary headers.
    return result.toTextStreamResponse();

  } catch (error) {
    // 5. **Robust Error Handling**
    // Use the AI SDK's unified error check if needed, but a general catch block 
    // is often enough in a route handler, ensuring you return a JSON response 
    // for non-streaming errors.
    console.error("AI Streaming Error:", error);  

    // Return a standard JSON error response if streaming fails before starting
    return NextResponse.json(
      {
        error: "Failed to generate streaming response.",
        details: error instanceof Error ? error.message : "An unknown error occurred."
      },
      { status: 500 }
    );
  }
}