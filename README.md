# Job Form Autofill Chrome Extension (Manifest V3)

A simple Chrome extension that autofills common job application fields with one click.

## Features
- Autofills:
  - Full Name
  - Email Address
  - Phone Number
  - Skills / Experience
- Uses content scripts to detect form fields via label/placeholder/name/id matching
- Works on most standard job application forms

## Tech Used
- JavaScript (ES6+)
- Chrome Extensions (Manifest V3)

## Setup / Installation
1. Download/clone this repository
2. Open Chrome and go to `chrome://extensions`
3. Enable **Developer mode**
4. Click **Load unpacked**
5. Select this project folder

## How to Use
1. Open any job application form page
2. Click the extension icon
3. Click **Autofill Form**
4. The fields will be filled automatically

## Notes
- The data to fill can be edited in `content.js` inside `USER_DATA`.
