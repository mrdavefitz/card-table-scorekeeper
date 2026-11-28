# Word list for "Check a word"

`word-list.txt` is the [Wordnik Wordlist](https://github.com/wordnik/wordlist)
(file `wordlist-20210729.txt`), an open English word list made for word games:
198,422 words, one per line, lowercase a–z. The original file wraps each word in
quotes; they were removed so the app can read it as plain lines.

License: MIT, copyright 2020 Wordnik. See `LICENSE-wordnik.txt`.

## How the app uses it

- The app downloads this file the first time someone opens **Check a word**
  (in Scrabble, Upwords, Bananagrams, Boggle and Quiddler), then the service
  worker (`sw.js`) keeps it in its own cache so checks work offline. That cache
  is not cleared when `APP_VERSION` changes, so the file is downloaded only once.
- Meanings come from the free online Dictionary API
  (https://api.dictionaryapi.dev) when the phone is online.

## Updating the list

1. Download the newest `wordlist-*.txt` from https://github.com/wordnik/wordlist.
2. Remove the quotes: `tr -d '"\r' < wordlist-YYYYMMDD.txt > word-list.txt`
3. Raise `WORD_LIST_CACHE_NAME` in `sw.js` (for example `-v2`) so phones fetch the new file.
