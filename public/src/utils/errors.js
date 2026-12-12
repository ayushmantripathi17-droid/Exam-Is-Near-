// public/src/utils/errors.js — plain-language messages for the errors students actually hit.
// Raw status codes, JSON bodies and "Failed to fetch" are for the console, not for people.

export function friendlyAiError(status, bodyText) {
  let code = "";
  try {
    code = (JSON.parse(bodyText || "{}") || {}).code || "";
  } catch (_) {
    /* body was not JSON */
  }
  if (status === 429 && code === "FREE_DAILY_LIMIT")
    return "⭐ You've used today's free AI messages. They reset at midnight (IST), or upgrade to Pro for much more.";
  if (status === 429) return "The AI is busy right now. Please try again in a minute.";
  if (status === 401) return "Please sign in to use the AI assistant.";
  if (status === 403) return "This account can't use the AI right now. Contact support if you think this is a mistake.";
  if (status === 400) return "That message couldn't be processed. Try rephrasing it.";
  return "The AI service had a problem. Please try again in a moment.";
}

export function friendlyNetworkError() {
  return "Couldn't reach the AI. Check your internet connection and try again.";
}
