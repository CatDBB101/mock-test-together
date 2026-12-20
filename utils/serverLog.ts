export default function serverLog(text: string, action: string = "ACTION") {
  console.log(`[${action}] - ${text}`);
}
