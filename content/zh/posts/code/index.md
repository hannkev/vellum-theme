{
  "title": "代码块",
  "description": "行内代码、语法高亮、复制按钮和纯文本输出。",
  "date": "2026-03-04T10:00:00+08:00",
  "category": "tech",
  "collection": "showcase",
  "part": 4
}

## 行内代码

给文件名或命令加上一对反引号，例如 `index.md` 和 `hugo server`。

## Python

点代码块右上角的「复制」，可以取走整段代码。

~~~python
minutes = [35, 45, 40, 30, 55, 75, 65]
average = sum(minutes) / len(minutes)
print(f"{average:.2f} min")
~~~

## 纯文本输出

~~~text
49.29 min
~~~

## JavaScript

换一个语言标记，同一段计算就能以另一套语法高亮显示。

~~~javascript
const minutes = [35, 45, 40, 30, 55, 75, 65]
const total = minutes.reduce((sum, n) => sum + n, 0)
console.log((total / minutes.length).toFixed(2))
~~~

## 在 Markdown 里怎么写

用三条波浪线围住代码，第一行加上语言名。

````markdown
~~~python
print("Hello, Vellum!")
~~~
````
