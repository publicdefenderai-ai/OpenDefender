# Access-response regression fixtures

Two credential-free official-source requests returned HTTP 403. The manifest records the actual status, acquisition time, content type, original response hash and retained fixture hash.

`0.html` is the complete 118-byte response. `1.html` retains only the actual title and the challenge script path (without its query string), placed in a synthetic HTML wrapper. The original inline challenge script and per-request values are deliberately not committed. These are collector test fixtures, not retained legal authorities or proof of statutory content.

Tests replay the observed HTTP 403 status. Separate, explicitly synthetic HTTP 200 replays test detection of the retained challenge structure. Plain-text denials and misleading legal titles are additional labeled synthetic regression cases; they are not represented as captured responses.
