import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI as string;

// Reuse a single connection across hot-reloads/invocations instead of
// calling mongoose.connect() on every request (the previous anti-pattern).
declare global {
  // eslint-disable-next-line no-var
  var _mongooseConn: Promise<typeof mongoose> | undefined;
}

export function connectToDatabase(): Promise<typeof mongoose> {
  if (!MONGODB_URI) {
    throw new Error("MONGODB_URI is not set");
  }

  if (!global._mongooseConn) {
    global._mongooseConn = mongoose.connect(MONGODB_URI);
  }

  return global._mongooseConn;
}
