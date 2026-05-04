// import { anthropic } from "@ai-sdk/anthropic"; // You must run: pnpm add @ai-sdk/anthropic
// import { generateText, tool, ModelMessage, stepCountIs } from "ai";
// import { z } from "zod";
// import { exa } from "./utils";
// import { title } from "process";

// export const generateResponse = async (
//   messages: ModelMessage[],
//   updateStatus?: (status: string) => void,
// ) => {
//   const { text } = await generateText({
//     model: anthropic("anthropic/claude-sonnet-4.5") as any,
//     system: `You slack bot assistant.keep ur reaponses concise and to the point.
//  -Do not tag users.
//  -Current date is ${new Date().toISOString().split("T")[0]}`,
//     messages,
//     maxSteps: 10,
//     tools: {
//       getWeather: tool({
//         description: "Get the current weather for a given location",
//         parameters: z.object({
//           latitude: z.number().describe("The latitude of the location"),
//           longitude: z.number().describe("The longitude of the location"),
//           cityName: z.string().describe("The name of the city"),
//         }),
//         execute: async ({ latitude, longitude, cityName }) => {
//           // Placeholder: Implement weather fetching logic here
//           return `Weather in ${cityName} at (${latitude}, ${longitude}): Sunny, 25°C`;
//         },
//       }),
//       searchWeb: tool({
//         description: "use this to search web for information",
//         parameters: z.object({
//           query: z.string(),
//           specimenDomain: z
//             .string()
//             .nullable()
//             .describe(
//               "a domain to search if the user e.g. bbc.com. Should be only the domain name without the protocol ",
//             ),
//         }),
//         execute: async ({ query, specimenDomain }) => {
//           updateStatus?.(`is searching the web for ${query}...`);
//           const { results } = await exa.searchAndContents(query, {
//             livecrawl: "always",
//             numResults: 3,
//             includeDomains: specimenDomain ? [specimenDomain] : undefined,
//           });
//           return {
//             results: results.map((result) => ({
//               title: result.title,
//               url: result.url,
//               snippet: result.text.slice(0, 1000),
//             })),
//           };
//         },
//       }),
//     },
//   });

//   // Convert markdown to Slack mrkdwn format
//   return text.replace(/\[(.*?)\]\((.*?)\)/g, "<$2|$1>").replace(/\*\*/g, "*");
// };

// import { anthropic } from "@ai-sdk/anthropic";
// import { generateText, tool, CoreMessage } from "ai"; // Changed ModelMessage to CoreMessage
// import { z } from "zod";
// import { exa } from "./utils";

// export const generateResponse = async (
//   // Use CoreMessage[] to match the modern AI SDK standard
//   messages: CoreMessage[],
//   updateStatus?: (status: string) => void,
// ) => {
//   const { text } = await generateText({
//     model: anthropic("anthropic/claude-sonnet-4.5") as any, // Updated to a valid model string
//     system: `You are a Slack bot assistant. Keep your responses concise and to the point.
//  - Do not tag users.
//  - Current date is ${new Date().toISOString().split("T")[0]}`,
//     messages,
//     maxSteps: 10,
//     // Updated to a valid model string
//     tools: {
//       getWeather: tool({
//         description: "Get the current weather for a given location",
//         parameters: z.object({
//           latitude: z.number().describe("The latitude of the location"),
//           longitude: z.number().describe("The longitude of the location"),
//           cityName: z.string().describe("The name of the city"),
//         }),
//         execute: async ({ latitude, longitude, cityName }) => {
//           return `Weather in ${cityName} at (${latitude}, ${longitude}): Sunny, 25°C`;
//         },
//       }),
//       searchWeb: tool({
//         description: "Use this to search the web for information",
//         parameters: z.object({
//           query: z.string(),
//           specimenDomain: z
//             .string()
//             .nullable()
//             .describe(
//               "A specific domain to search, e.g., bbc.com. No protocol.",
//             ),
//         }),
//         execute: async ({ query, specimenDomain }) => {
//           updateStatus?.(`searching the web for "${query}"...`);

//           const { results } = await exa.searchAndContents(query, {
//             livecrawl: "always",
//             numResults: 3,
//             // Uses the key name from parameters above
//             includeDomains: specimenDomain ? [specimenDomain] : undefined,
//           });

//           return {
//             results: results.map((result) => ({
//               title: result.title,
//               url: result.url,
//               snippet: result.text.slice(0, 1000),
//             })),
//           };
//         },
//       }),
//     },
//   });

//   // Slack uses a specific markdown format (mrkdwn)
//   // Bold is *text* (not **) and links are <url|text>
//   return text
//     .replace(/\*\*(.*?)\*\*/g, "*$1*")
//     .replace(/\[(.*?)\]\((.*?)\)/g, "<$2|$1>");
// };

import { anthropic } from "@ai-sdk/anthropic";
import { generateText, tool, CoreMessage } from "ai"; // Changed ModelMessage to CoreMessage
import { z } from "zod";
import { exa } from "./utils";

export const generateResponse = async (
  // Use CoreMessage[] to match the modern AI SDK standard
  messages: CoreMessage[],
  updateStatus?: (status: string) => void,
) => {
  const { text } = await generateText({
    model: anthropic("anthropic/claude-sonnet-4.5") as any, // Updated to a valid model string
    system: `You are a Slack bot assistant. Keep your responses concise and to the point.
 - Do not tag users.
 - Current date is ${new Date().toISOString().split("T")[0]}`,
    messages,
    maxSteps: 10,
    tools: {
      getWeather: tool({
        description: "Get the current weather for a given location",
        parameters: z.object({
          latitude: z.number().describe("The latitude of the location"),
          longitude: z.number().describe("The longitude of the location"),
          cityName: z.string().describe("The name of the city"),
        }),
        execute: async ({ latitude, longitude, cityName }) => {
          return `Weather in ${cityName} at (${latitude}, ${longitude}): Sunny, 25°C`;
        },
      }),
      searchWeb: tool({
        description: "Use this to search the web for information",
        parameters: z.object({
          query: z.string(),
          specimenDomain: z
            .string()
            .nullable()
            .describe(
              "A specific domain to search, e.g., bbc.com. No protocol.",
            ),
        }),
        execute: async ({ query, specimenDomain }) => {
          updateStatus?.(`searching the web for "${query}"...`);

          const { results } = await exa.searchAndContents(query, {
            livecrawl: "always",
            numResults: 3,
            // Uses the key name from parameters above
            includeDomains: specimenDomain ? [specimenDomain] : undefined,
          });

          return {
            results: results.map((result) => ({
              title: result.title,
              url: result.url,
              snippet: result.text.slice(0, 1000),
            })),
          };
        },
      }),
    },
  });

  // Slack uses a specific markdown format (mrkdwn)
  // Bold is *text* (not **) and links are <url|text>
  return text
    .replace(/\*\*(.*?)\*\*/g, "*$1*")
    .replace(/\[(.*?)\]\((.*?)\)/g, "<$2|$1>");
};