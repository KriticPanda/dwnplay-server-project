| Method | Path | Auth | Description |
| --- | --- | --- | --- |
| `GET` | `/` | No | Health check. |
| `POST` | `/api/users` | No | Create an account. |
| `POST` | `/api/auth/login` | No | Log in and receive a JWT. |
| `GET` | `/api/auth/verify` | Bearer token | Verify a JWT and return the current user. |
| `GET` | `/api/games` | No | List games, sorted by title. |
| `GET` | `/api/games/:gameId` | No | Get a game by numeric ID. |
| `GET` | `/api/requests/open` | No | List open requests. |
| `GET` | `/api/requests/search?gameId=:gameId` | Bearer token | Search open requests for a game, excluding the current user's requests. |
| `GET` | `/api/requests` | Bearer token | List the current user's requests. |
| `POST` | `/api/requests` | Bearer token | Create a request. |
| `PATCH` | `/api/requests/:requestId` | Bearer token | Update the current user's request. |
| `DELETE` | `/api/requests/:requestId` | Bearer token | Delete the current user's request. |
| `POST` | `/api/chats` | Bearer token | Start or retrieve a chat for an open request. |
| `GET` | `/api/chats` | Bearer token | List the current user's chats. |
| `GET` | `/api/chats/:chatId` | Bearer token | Get a chat the current user participates in. |
| `POST` | `/api/chats/:chatId/messages` | Bearer token | Send a message in a chat. |
