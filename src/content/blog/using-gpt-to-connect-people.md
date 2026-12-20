---
title: "Using GPT to connect people"
description: "How GPT can match people with similar intentions: the architecture, matching strategies, optimisations and open questions behind the I Want To app."
pubDate: "Apr 12 2023"
tags: ["ai", "gpt", "system-design"]
---

*Originally published on [Medium](https://medium.com/@kdalkafoukis/using-gpt-to-connect-people-3a86bd9a72a3) on April 12, 2023.*

ChatGPT, a language model based on the GPT-3.5 architecture, has already made significant contributions to various fields (Of course I use ChatGPT to help write this post).

The current focus seems to be on using it for personal productivity, mainly as an assistant or automation tool.

I am working on a project that explores how GPT’s potential can be leveraged for the benefit of multiple users. The blog post will cover topics such as architecture, challenges, optimisations, open questions, and use cases. Additionally, the proposed design can serve as a foundation for various other projects, as the concept and the architecture can be generalised.

Although future comparisons will involve different APIs and models, for this project, we will assume the use of OpenAI’s GPT models.

## App Description

The current version of the app I Want To resembles a notepad, with the user being able to write a new topic and view a list of existing topics. Clicking on a topic allows the user to see any matches and interact with them.

To achieve this, we will be leveraging the power of GPT to perform database searches and cluster strings. This will enable users to easily find relevant topics and engage with their matches.

We assume that the user’s input refers to a single topic, as the app has not been tested in scenarios where the input includes multiple topics.

## Example scenarios

**Example 1.**

- Someone writes *I want to buy a blue chair*
- Someone else writes *I am selling a blue chair*
- The app should match those two

**Example 2.**

- Someone writes *I want to find someone to discuss about dogs*
- Someone else writes *I love dogs*
- The app should match those two

## System Design — Architecture

The system comprises a database that stores user information, topics, matches, and messages.

Whenever a user creates a new topic, the topic is saved in the database. GPT searches through the existing topics in the database and attempts to find a match with the new topic. Whenever a match is found, the database is updated for both users.

Users can then communicate with each other through text messaging.

```
+--------+    +--------+    +--------+
|  DB    |<-->|  API   |<-->|  GPT   |
+--------+    +--------+    +--------+
                  ^
                  |
                  v
              +--------+
              | Client |
              +--------+
```

## Questions

- Which model should be used? Different models have different cost and accuracy levels.
- What kind of questions are likely to yield the best results from our model?
- How can we ensure that our system is not being used for illegal activities and what measures can we take to prevent this from happening?
- How can we reduce costs?
- Would it be possible to scale our system’s performance by using multiple instances of the GPT API?
- What is the best limit in the number of chars per question? There is a maximum number of tokens including both questions and answer and the batch needs to have space for all of them. 1 to 1 architecture can support the maximum number of characters per query.

## Matching topics using GPT

### One-to-one matching

**Query**

```
"assistant message"
user 1: "topic user 1"
user 2: "topic user 2"
do user 1 and 2 match?
Answer: Yes or No
```

**Advantages:**

- Easier architecture

**Disadvantages:**

- Multiple API calls are needed

In the above implementation, every time a new topic is posted, the algorithm loops through all the database topics and performs a GPT search for every database entry. This process can be slow and expensive, especially as the database grows in size.

One way to optimise this process is by using a technique called “early stopping.” Imagine we have three topics: A, B, and C, and a new topic D that will match with topics A, B, and C.

#### Scenario 1

- A matches [B, C]
- B matches [A, C]
- C matches [A, B]

Using our 1 by 1 matching algorithm, instead of asking GPT the question three times, when we find topic A, we can stop asking GPT and match the rest of the topics from the array of matches. This is because if D matches with A, it will also match with the topics that A matches with (i.e., B and C).

This technique can significantly reduce the number of GPT queries needed and improve performance. However, if there is no match, the algorithm still has to search for all entries, which can be time-consuming.

#### What if D matches only A

If the new topic D matches only A, then the algorithm will still have to query GPT for the remaining two topics, B and C. Once it has determined that there are no matches for D with B or C, it will add the new topic D to the database with the match information.

In this case, the performance of the system will not be improved as much as it would have been if the new topic matched with multiple existing topics. However, the system will still benefit from the reduced number of queries to GPT in the future when a new topic is added that matches multiple existing topics.

#### Scenario 2

- A = “I love dogs”
- B = “I love animals”
- C = “I love Poodle”
- D = “I love cats”

**Matches:**

- **A matches [B, C]:** Since “I love dogs” is a specific type of love for animals, it can be matched with the broader category of “I love animals.” Additionally, since “Poodle” is a type of dog, it can also be matched with “I love dogs.”
- **B matches [A, C, D]:** “I love animals” is a broader statement than “I love dogs” or “I love cats,” so it can match with both of these statements. It can also match with “I love Poodle” since Poodles are a type of animal.
- **C matches [A]:** “I love Poodle” is a very specific statement, so it can only match with “I love dogs” since Poodles are a type of dog.
- **D matches [B]:** “I love cats” is a specific type of love for animals, so it can be matched with the broader statement of “I love animals.”

### One to Many (batch) matching

Group a number of topics of the form:

**Query**

```
"assistant message"
user 1: "topic user 1"
user 2: "topic user 2"
…
user n: "topic user n"
return the list of users that user 1 matches with.
```

**Advantages:**

- Fewer API calls are needed
- Cheaper, less tokens per request

**Disadvantages:**

- More challenges

## Optimisations that can be used for matching using GPT

There are several optimisations that can be used for matching using GPT. A few of them are:

- **Caching:** Once a match has been made between two topics, it can be stored in a cache to avoid querying GPT again for future matches between those topics. This can significantly improve performance and reduce costs by reducing the number of queries made to GPT.
- **Partial matching:** Instead of matching an entire sentence or topic at once, the system can use partial matching to match smaller parts of the sentence. For example, instead of trying to match “I love Golden Retrievers,” the system can try to match “Golden Retrievers” or even just “Retrievers.” This can help to increase the chances of finding a match and reduce the number of queries made to GPT.
- **Prioritisation:** Instead of looping through all of the topics in the database to find a match, the system can prioritise topics based on their likelihood of being a match. This can be done by analysing previous matches to identify patterns. By prioritising topics, the system can reduce the number of queries made to GPT and improve performance.
- **Grouping:** The system can group similar topics together to reduce the number of queries made to GPT. For example, instead of querying GPT separately for “Golden Retrievers,” “Labrador Retrievers,” and “Poodles,” the system can group these topics together under the broader topic of “Dog Breeds” and query GPT once for this broader topic.
- **Parallel processing:** By processing them in parallel, the system can improve the speed of matching. This can be done using multi-threading or distributed processing techniques.
- **Batch processing:** Instead of processing each topic individually, the system can process a batch of topics at once. This can reduce the overhead of starting and stopping processing for each individual topic and can make better use of system resources.

These optimisations can help to improve the efficiency and effectiveness of the matching process, making it faster, more accurate, more cost effective and less resource-intensive.

## Notes

- I tested manually in playground “text-davinci-003” and “gpt-3.5-turbo” and “davinci” gave me more predictable results, but is much more expensive. You can switch from one api to the other seamlessly.
- 1 to Many questions depending on the final question gave me some unexpected results but I didn’t test enough to make a conclusion that the more information the worst it can be.
- If someone wants to make a specific type of application based on this one he could add more questions in the prompt:

  ```
  user 1: "topic user 1"
  user 2: "topic user 2"
  do user 1 and 2 match?
  are those topics related to shopping?
  ```

- GPT will not allow people to match if the topic is censored. Someone could use aliases for keywords to bypass it or other future solutions.

## PS

Intelligence as a Service is likely to be a trending keyword in the future, with GPT-x as a prime example of a technology powering the new generation of apps.

The combination of database usage with GPT-like technology can open up new opportunities for applications. It acts like a memory in some way.

We live in exciting times, and the future is full of promise.

## App link

If you are curious to test the demo app visit [iwantto.app](https://iwantto.app/). You and your friends can write similar topics and see if you match. Give it a try and let me know how it goes!

## Contact

If you enjoyed the blog or have any questions or comments, don’t hesitate to reach out to me at [kdalkafoukis@gmail.com](mailto:kdalkafoukis@gmail.com). I look forward to hearing from you!
