{
  "title": "Images and charts",
  "description": "Post images, captions, a bar chart and table alignment.",
  "date": "2026-03-02T10:00:00+08:00",
  "category": "study",
  "collection": "showcase",
  "part": 2
}

## A regular image

![A white sail in a bay below distant hills](/images/coast.svg)

This cover illustration lives in the shared folder at `static/images/coast.svg`. Omit `static` in the link.

~~~markdown
![A white sail in a bay below distant hills](/images/coast.svg)
~~~

## Charts and captions

{{< figure src="chart.svg"
  alt="345 minutes of reading in all. Saturday led with 55 minutes in print and 20 on screen."
  caption="Figure 1 · Daily reading time (sample data)" >}}

## Tables

| Day | Print (min) | Digital (min) | Total (min) |
| :--- | ---: | ---: | ---: |
| Mon | 25 | 10 | **35** |
| Tue | 15 | 30 | **45** |
| Wed | 30 | 10 | **40** |
| Thu | 20 | 10 | **30** |
| Fri | 35 | 20 | **55** |
| Sat | 55 | 20 | **75** |
| Sun | 45 | 20 | **65** |
| **Week** | **225** | **120** | **345** |

Put the unit in the header. Use `:---` for left-aligned labels, `---:` for right-aligned numbers and `:---:` to center a column.

~~~markdown
| Day | Print (min) | Digital (min) | Total (min) |
| :--- | ---: | ---: | ---: |
| Mon | 25 | 10 | **35** |
| Tue | 15 | 30 | **45** |
| Wed | 30 | 10 | **40** |
| Thu | 20 | 10 | **30** |
| Fri | 35 | 20 | **55** |
| Sat | 55 | 20 | **75** |
| Sun | 45 | 20 | **65** |
| **Week** | **225** | **120** | **345** |
~~~

## Adding a captioned image

Put a photo or an exported chart next to the post’s `index.md` and refer to it by filename.

~~~text
figures/
├── index.md
└── chart.svg
~~~

For an image without a caption, use Markdown.

~~~markdown
![Reading this week](chart.svg)
~~~

Use Hugo’s `figure` for a caption. Write a description in `alt` and the text below the image in `caption`.

~~~markdown
{{</* figure src="chart.svg"
  alt="345 minutes of reading in all. Saturday led with 55 minutes in print and 20 on screen."
  caption="Figure 1 · Daily reading time (sample data)" */>}}
~~~
