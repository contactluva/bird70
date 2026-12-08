export default function handler(req, res) {
  // Thay chuỗi này bằng mật khẩu bạn tự đặt (sẽ nhập vào ô Verify Token trên Meta)
  const VERIFY_TOKEN = "Luva654321";

  // 1. Xử lý bước Xác minh (GET) khi bạn bấm nút Xác minh trên Meta
  if (req.method === "GET") {
    const mode = req.query["hub.mode"];
    const token = req.query["hub.verify_token"];
    const challenge = req.query["hub.challenge"];

    if (mode === "subscribe" && token === VERIFY_TOKEN) {
      return res.status(200).send(challenge);
    }
    return res.status(403).send("Sai Verify Token");
  }

  // 2. Xử lý khi có người nhắn tin vào Fanpage (POST)
  if (req.method === "POST") {
    const body = req.body;

    if (body.object === "page") {
      body.entry.forEach((entry) => {
        const webhookEvent = entry.messaging[0];
        console.log("Tin nhắn nhận được:", webhookEvent);
        // Sau này bạn sẽ viết code gọi API trả lời tin nhắn tại đây
      });
      return res.status(200).send("EVENT_RECEIVED");
    }
    return res.status(404).send("Not Found");
  }

  return res.status(405).send("Method Not Allowed");
}
