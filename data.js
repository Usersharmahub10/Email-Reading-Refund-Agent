[{ "id": "0fba4b6faaf24b51e7d3378ff1e1fbc7", "value": { "actionRequests": [{ "name": "refund", "args": { "emails": [{ "date": "Mon, 4 Nov 2024 10:30:00 +0000", "from": "john.doe@example.com", "id": "18c3f2a1b5d6e789", "snippet": "Hi, I purchased your JavaScript masterclass course last week but I would like to request a refund. The course content doesn't match what was advertised...", "subject": "Refund Request - JavaScript Course" }, { "date": "Sat, 2 Nov 2024 09:15:00 +0000", "from": "mike.chen@example.com", "id": "18c3d5b8e1f3a456", "snippet": "Hello Codersgyan team, I need to request a refund for the Full Stack course I bought 3 days ago. I'm facing some financial difficulties and cannot continue...", "subject": "Course Refund Request - Order #CR-2024-1538" }] }, "description": "Refund Pending approval\n\nTool: refund\nArgs: {\n  \"emails\": [\n    {\n      \"date\": \"Mon, 4 Nov 2024 10:30:00 +0000\",\n      \"from\": \"john.doe@example.com\",\n      \"id\": \"18c3f2a1b5d6e789\",\n      \"snippet\": \"Hi, I purchased your JavaScript masterclass course last week but I would like to request a refund. The course content doesn't match what was advertised...\",\n      \"subject\": \"Refund Request - JavaScript Course\"\n    },\n    {\n      \"date\": \"Sat, 2 Nov 2024 09:15:00 +0000\",\n      \"from\": \"mike.chen@example.com\",\n      \"id\": \"18c3d5b8e1f3a456\",\n      \"snippet\": \"Hello Codersgyan team, I need to request a refund for the Full Stack course I bought 3 days ago. I'm facing some financial difficulties and cannot continue...\",\n      \"subject\": \"Course Refund Request - Order #CR-2024-1538\"\n    }\n  ]\n}" }], "reviewConfigs": [{ "actionName": "refund", "allowedDecisions": ["approve", "edit", "reject"] }] } }]


    `
Refund Pending approval

Tool: refund
Args ; {"emails" : ["john.doe@example.com" , "mike.chen@example.com"]}

Choose :
1. approve
2. reject


`
