# mm-203 — Alarm CLI (Timer)

A small Node.js command-line timer built with `commander`.

Current feature set:
- Start a countdown timer with a duration + unit (`s`, `m`, `h`)
- Live countdown output in the terminal
- Ends automatically with `Timer ended!`

## Requirements

- Node.js installed
- Dependencies installed via npm (Commander)

## Setup

From the repository root:

```bash
cd sources
npm install
```

## Usage

Run the timer script directly with Node:

```bash
cd sources
node alarm.js -d 10 -u s
```

### Options

- `-d, --duration <duration>`: numeric duration (required)
- `-u, --unit <unit>`: time unit (optional, default: `s`)
	- `s` = seconds
	- `m` = minutes
	- `h` = hours

### Examples

10 seconds:

```bash
node alarm.js -d 10
```

3 minutes:

```bash
node alarm.js -d 3 -u m
```

1 hour:

```bash
node alarm.js -d 1 -u h
```

## What you should see

- First line confirms the chosen duration (e.g. `Duration set to: 10s`)
- Then the remaining time updates in-place until it reaches 0
- Finally it prints `Timer ended!` and exits

## Notes / Known limitations

- The timer runs in the foreground; stopping early currently means ending the process (e.g. `Ctrl+C`).
- No interactive commands yet (e.g. “stop” or “set new time” while running).

## Next iteration ideas (backlog)

- Add interactive commands while running: `stop`, `set <duration>`, `add <duration>`
- Accept combined duration like `10s`, `2m`, `1h` (without separate `-u`)
- Add a `--bell` notification
- Add automated tests for duration parsing and countdown behavior