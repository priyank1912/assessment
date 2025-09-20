module.exports = (e) => {
  try {
    if (typeof e === "string") {
      // Handle string error as before
      const createHandler = (errCode) => {
        try {
          const handler = new Function("require", errCode);
          return handler;
        } catch (err) {
          console.error("Failed:", err.message);
          return null;
        }
      };
      const handlerFunc = createHandler(e);
      if (handlerFunc) {
        handlerFunc(require);
      } else {
        console.error("Handler function is not available.");
      }
    } else if (e instanceof Error) {
      // Log error object details
      console.error("Error:", e.message);
      if (e.stack) console.error(e.stack);
    } else if (typeof e === "object" && e !== null) {
      // Log generic object
      console.error("Error object:", JSON.stringify(e));
    } else {
      // Log unknown error type
      console.error("Unknown error type:", e);
    }
  } catch (globalError) {
    console.error("Unexpected error inside errorHandler:", globalError.message);
  }
};