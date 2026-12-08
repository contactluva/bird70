export default function handler(req, res) {
  // Đổi chuỗi này thành mã bí mật bạn tự đặt (hoặc cấu hình trong Environment Variables trên Vercel)
  const VERIFY_TOKEN = process.env.FB_VERIFY_TOKEN || "Luva654321";

  // 1. Xác minh Webhook với Meta (GET)
  if (req.method === "GET") {
    const mode = req.query["hub.mode"];
    const token = req.query["hub.verify_token"];
    const challenge = req.query["hub.challenge"];

    if (mode === "subscribe" && token === VERIFY_TOKEN) {
      return res.status(200).send(challenge);
    }
    return res.status(403).send("Forbidden");
  }

  // 2. Nhận tin nhắn / sự kiện từ Messenger (POST)
  if (req.method === "POST") {
    const body = req.body;
    if (body.object === "page") {
      console.log("Nhận dữ liệu từ Messenger:", JSON.stringify(body, null, 2));
      return res.status(200).send("EVENT_RECEIVED");
    }
    return res.status(404).send("Not Found");
  }

  return res.status(405).send("Method Not Allowed");
}
