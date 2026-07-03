import http from "http";
import fs from "fs";

async function getUsers() {
  const response = await fetch(
    "https://jsonplaceholder.typicode.com/users"
  );

  const users = await response.json();

  fs.writeFileSync(
    "users.json",
    JSON.stringify(users, null, 2)
  );
}

await getUsers();

const server = http.createServer((req, res) => {

  if (req.url === "/users") {

    const data = fs.readFileSync("users.json", "utf8");

    res.writeHead(200, {
      "Content-Type": "application/json"
    });

    res.end(data);

  }

  else if (req.url.startsWith("/users/")) {

    const id = req.url.split("/")[2];

    const users = JSON.parse(
      fs.readFileSync("users.json", "utf8")
    );

    const user = users.find(u => u.id == id);

    if (user) {

      res.writeHead(200, {
        "Content-Type": "application/json"
      });

      res.end(JSON.stringify(user));

    } else {

      res.writeHead(404, {
        "Content-Type": "application/json"
      });

      res.end(
        JSON.stringify({
          message: "User topilmadi"
        })
      );

    }

  }

  else {

    res.writeHead(404, {
      "Content-Type": "application/json"
    });

    res.end(
      JSON.stringify({
        message: "Route topilmadi"
      })
    );

  }

});

server.listen(3000, () => {
  console.log("Server ishlayapti...");
});