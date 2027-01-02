{
  "title": "数学公式",
  "description": "行内公式、分式、根号、求和与矩阵。",
  "date": "2026-03-03T10:00:00+08:00",
  "category": "study",
  "collection": "showcase",
  "part": 3,
  "numberEquations": true
}

## 行内公式

在正文中写 \(a^2+b^2=c^2\)，公式会跟着文字排在同一行。

~~~latex
\(a^2+b^2=c^2\)
~~~

## 独立公式

在文章头部的 JSON 配置中加上 `"numberEquations": true`，独立公式会从 (1) 开始依次编号。行内公式不参与编号。

$$
x=\frac{-b\pm\sqrt{b^2-4ac}}{2a}
$$

~~~latex
$$
x=\frac{-b\pm\sqrt{b^2-4ac}}{2a}
$$
~~~

## 求和与下标

$$
\bar{x}=\frac{1}{n}\sum_{i=1}^{n}x_i
$$

~~~latex
$$
\bar{x}=\frac{1}{n}\sum_{i=1}^{n}x_i
$$
~~~

## 矩阵

$$
A=\begin{bmatrix}
1 & 2 \\
3 & 4
\end{bmatrix}
$$

~~~latex
$$
A=\begin{bmatrix}
1 & 2 \\
3 & 4
\end{bmatrix}
$$
~~~
