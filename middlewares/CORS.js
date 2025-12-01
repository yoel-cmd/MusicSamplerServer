export default function cors(req, res, next) {
  res.header("Access-Control-Allow-Origin", "http://localhost:5173");
  next();
}
