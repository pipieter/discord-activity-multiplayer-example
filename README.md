# Discord Activity Multiplayer Example

This is an example chatroom with a simple Javascript/HTML frontend and a C# backend. Communication between the frontend and backend happen through [WebSockets](https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API), and the application is both browser and Discord activity compatible. Because both the browser and Discord activity communicate with the

This application features no OAuth from Discord, in order to maximize compatibility between Discord and web browsers.

## Set-up

The backend server is a C# application that launches on http://localhost:5000. It can be started with:

```bash
cd server
dotnet run
```

The frontend server is a Javascript server using Vite that launches on http://localhost:5173 by default. It can be initialized and started with:

```bash
cd client
npm install
npm run dev
```

These two commands set up the local servers. The frontend server and discord require proper URL mappings. In this example, we'll be generating them through [cloudflared](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/). Two urls need to be generated, one for the frontend and one for the backend.

### Generating URLs

In order to generate these URLs, you can use the following command. As a reminder, the frontend has host http://localhost:5173 and the backend http://localhost:5000 by default.

```bash
cloudflared tunnel --url localhost:5000
```

This should result in a log as follows:

![](./docs/url-generation.png)

The resulting URL can be found in the box, which in this case was https://javascript-florida-acres-walt.trycloudflare.com.

Two URLs need to be generated, one for port 5000 (the backend) and port 5173 (the frontend). Throughout the rest of this set-up guide, the URLs https://frontend-placeholder.trycloudflare.com and https://backend-placeholder.trycloudflare.com will be used to represent the frontend and backend respectively.

### Adapting the frontend

Now that we have our two URLs for the frontend and backend, https://frontend-placeholder.trycloudflare.com and https://backend-placeholder.trycloudflare.com respectively, we can properly set-up the frontend so it knows who to communicate with. At two different places these need to be inserted.

- In ./client/vite.config.js, the variable `FRONTEND_URL` needs to be adapted so it has the frontend URL.
- In ./client/main.js, the variable `BACKEND_URL` needs to be adapted so it has the backend URL.

The frontend will automatically restart itself because of Vite.

### Discord activity integration

In order to integrate the application with Discord, two settings need to be changed. [Once your activity has been set up](https://docs.discord.com/developers/activities/building-an-activity#step-2-creating-an-app), navigate to the [Discord developer's portal](https://discord.com/developers/applications) of your app, then to the Activities tab on the left, and finally to Activity URL Mappings.

For prefix `/`, fill in the URL of the frontend. Then add another URL mapping and map `/server` to the URL of the backend, as shown in the image below.

![](./docs/activities-portal.png)

The `/server` URL is required in order for the Discord activity sandbox to properly redirect to the backend server. Save your changes, and then if everything went well you should be able to use the application both as a Discord activity and as a web application in your web browser.