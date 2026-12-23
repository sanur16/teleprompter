# Teleprompter

Read your script just below the camera while your phone or computer films you.

- Write as many scripts as you like. Split them into sections to film each part as its own clip.
- Hold a finger on the words to pause them, drag to move them, lift to carry on. Filming continues throughout.
- Set the pace, text size, column width, position, countdown and camera to suit you.
- Turn the camera off to use it as a plain teleprompter for speeches, lessons or calls.
- Mirror the text for a glass teleprompter.

The app has no accounts or tracking. Your scripts stay in your browser.

## Option 1: use it on a phone

Phones only allow camera access on a secure `https://` page. Upload `index.html` to any web host that gives you an https address, then open that address on your phone.

GitHub can host it for free: fork this repository, open **Settings → Pages**, and publish the `main` branch. Your scripts and clips stay on your phone.

Clips are kept in the phone's browser. Open **Clips** and tap **Save to device** after filming. Browsers can clear stored data, so save anything you want to keep the same day.

## Option 2: save clips to a folder on your computer

Install [Node.js](https://nodejs.org) 18 or newer, then run this in the app's folder:

```
node server.mjs
```

Open http://localhost:8787. Clips save to the `recordings` folder. To choose another folder:

```
node server.mjs "/path/to/your/folder"
```

To film on your phone and save to the computer, put an https address in front of port 8787 with a private tunnel such as Tailscale Serve. Anyone who can open that address can add clips to the folder, so keep it private.

## Good to know

- Hold the phone upright for vertical video, or sideways for landscape. Turn it before you turn on the camera.
- Place the phone about an arm's length away. Narrow columns keep your eyes from moving side to side.
- Clips are MP4 on iPhone and Safari. Some browsers save WebM.
- On a computer, Space starts and stops. The arrow keys change section.

## License

MIT
