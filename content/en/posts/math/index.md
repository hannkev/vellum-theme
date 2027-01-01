{
  "title": "Math",
  "description": "Inline notation, fractions, roots, sums and matrices.",
  "date": "2026-03-02T10:00:00+08:00",
  "category": "study",
  "collection": "showcase",
  "part": 3,
  "numberEquations": true
}

## Inline notation

An expression like \(a^2+b^2=c^2\) sits on the same line as the text.

~~~latex
\(a^2+b^2=c^2\)
~~~

## Display equations

Set `"numberEquations": true` in the post’s JSON front matter to number display equations from (1). Inline expressions stay unnumbered.

$$
x=\frac{-b\pm\sqrt{b^2-4ac}}{2a}
$$

~~~latex
$$
x=\frac{-b\pm\sqrt{b^2-4ac}}{2a}
$$
~~~

## Sums and subscripts

$$
\bar{x}=\frac{1}{n}\sum_{i=1}^{n}x_i
$$

~~~latex
$$
\bar{x}=\frac{1}{n}\sum_{i=1}^{n}x_i
$$
~~~

## Matrices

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
