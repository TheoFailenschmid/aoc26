#!/bin/sh
# Note: this file is AI-generated (Claude) to help with testing; not part of the puzzle solutions.
# Usage: sh scripts/new-day.sh [day]   (prompts if no day is given)
day="$1"
if [ -z "$day" ]; then
  printf "Day number: "
  read -r day
fi

case "$day" in
  ''|*[!0-9]*) echo "Day must be a number" >&2; exit 1 ;;
esac

dir="day$day"
if [ -e "$dir" ]; then
  echo "$dir already exists" >&2
  exit 1
fi

mkdir -p "$dir"
cat > "$dir/index.ts" <<'TS'
const parse = (input: string) => input.trim().split(/\r?\n/);

export function task1(input: string) {
  const lines = parse(input);
  return lines.length;
}

export function task2(input: string) {
  const lines = parse(input);
  return lines.length;
}
TS
: > "$dir/input"
: > "$dir/output"
: > "$dir/example"
: > "$dir/example.output"

echo "Created $dir/ (paste puzzle input into $dir/input, then run: bun run solve $day)"
