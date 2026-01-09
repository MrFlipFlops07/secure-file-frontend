import { fetchAuthSession } from "aws-amplify/auth";

export async function getUserRole() {
  try {
    const session = await fetchAuthSession();
    const payload = session.tokens.idToken.payload;

    const groups = payload["cognito:groups"];
    return groups ? groups[0] : "user";
  } catch (err) {
    console.error("Failed to get role", err);
    return "user";
  }
}