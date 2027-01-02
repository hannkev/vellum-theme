{
  "title": "Code blocks",
  "description": "Inline code, syntax highlighting, copy controls and plain text output.",
  "date": "2026-03-04T10:00:00+08:00",
  "category": "tech",
  "collection": "showcase",
  "part": 4
}

## Inline code

Wrap filenames or commands in backticks, as in `index.md` and `hugo server`.

## Python

Use Copy in the top-right corner of the block to copy the entire snippet.

~~~python
minutes = [35, 45, 40, 30, 55, 75, 65]
average = sum(minutes) / len(minutes)
print(f"{average:.2f} min")
~~~

## Plain text output

~~~text
49.29 min
~~~

## JavaScript

Change the language label to highlight the same calculation in another language.

~~~javascript
const minutes = [35, 45, 40, 30, 55, 75, 65]
const total = minutes.reduce((sum, n) => sum + n, 0)
console.log((total / minutes.length).toFixed(2))
~~~

## Markdown source

Wrap the code in three tildes and add the language name to the opening line.

````markdown
~~~python
print("Hello, Vellum!")
~~~
````
