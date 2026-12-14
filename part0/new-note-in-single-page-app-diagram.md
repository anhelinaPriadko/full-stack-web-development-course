```mermaid
sequenceDiagram
    participant browser
    participant server

    Note right of browser: The user types a note and clicks Save to submit HTML form

    Note right of browser: JavaScript prevents the default form submission<br/>and renders the new note immediately

    browser->>server: POST https://studies.cs.helsinki.fi/exampleapp/new_note_spa
    activate server
    server-->>browser: 201 Created {"message": "note created"}
    deactivate server

    Note right of browser: The browser remains on the same page with no redirects or page reloads
```
