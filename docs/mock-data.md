# Mock Data

## Article

interface Article

- id
- title
- slug
- excerpt
- content
- coverImage
- category
- author
- tags
- views
- likes
- commentsCount
- publishedAt
- readingTime
- featured

---

## Category

interface Category

- id
- name
- slug
- color
- icon

---

## Author

interface Author

- id
- username
- fullName
- avatar
- bio
- followers
- following
- articleCount

---

## User

interface User

- id
- username
- fullName
- email
- avatar
- role
- joinedAt

---

## Comment

interface Comment

- id
- articleId
- user
- content
- createdAt
- likes
- replies

---

## Discussion

interface Discussion

- id
- title
- content
- author
- category
- replies
- createdAt

---

## Notification

interface Notification

- id
- title
- message
- type
- isRead
- createdAt

---

# Mock Files

mockArticles.ts

mockCategories.ts

mockAuthors.ts

mockUsers.ts

mockComments.ts

mockDiscussions.ts

mockNotifications.ts