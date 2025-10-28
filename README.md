# State & Event Word Count

This is an app that will help provide immediate feedback about the content length and estimated reading time, helping writers meet specific content requirements.

## Components

### TextInput Component

A component that creates a TextArea Element and it takes three props:

- **OnTextChange**: A function that track the changes on the input
- **Placeholder**: Placeholder text (optional)
- **initialValue**: Initial Text (optional)

**Example**

`<TextInput onTextChange={handleChange} placeholder="I know what you did last summer" initialValue=""/>`

### StatsDisplay Component

A component that show the stats on character, word count and show reading time. Its props are:

- **stats**: is an object that containe the character, word count and reading time.
  `stats { characterCount: 0, wordCount: 0, readingTime: 0}`
- **showReadingTime**: display the reading time if true and hide when false.

Stats props has three properties, one of those property is the **readTime** measured in minutes, the value of it is determined by taking the word count and dividing it with **200**. (_200 is the average word a person can read with in a minute_)

**Example**

`<StatsDisplay stats={stats} showReadingTime={false} />`

## CharacterCounter

A component that display Max and Min word count and a target reading time in minutes: it take three props:

- **minWords**: min words for an article
- **maxWords**: max words for an article
- **targetReadingTime**: a target time in minute

**Example**

`<CharacterCounter minWords={25} maxWords={100} targetReadingTime={3} />`
