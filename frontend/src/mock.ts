import { type PostDetail, type PostSummary } from '../../shared/forum_types.ts';

export function getPostTitleById(id: string): string {
    const foundObject = postSummaries.find(obj => obj.id.toString() === id);

    if (foundObject) {
        return foundObject.title
    } else {
        return ''
    }
}

export function getPostDetailById(id:string): PostDetail | null {
    const foundEnclosingObject = postDetails.find(obj => obj.post.id.toString() === id);
    if (foundEnclosingObject) {
        return foundEnclosingObject
    } else {
        return null 
    }
}

export const postSummaries:PostSummary[] =  [
    {
      "id": 12,
      "title": "Discussion: Photography Basics",
      "author": "Olivia Rodrigo",
      "created_at": "2025-07-26 12:30:00",
      "comment_count": 2
    },
    {
      "id": 11,
      "title": "Review of Local Events",
      "author": "Mia Khalifa",
      "created_at": "2025-07-25 12:30:00",
      "comment_count": 4
    },
    {
      "id": 10,
      "title": "My Experience with Environmental Issues",
      "author": "Harry Potter",
      "created_at": "2025-07-24 12:30:00",
      "comment_count": 5
    },
    {
      "id": 9,
      "title": "Question about Pet Care",
      "author": "Liam Neeson",
      "created_at": "2025-07-23 12:30:00",
      "comment_count": 4
    },
    {
      "id": 8,
      "title": "Tips for DIY Projects",
      "author": "Charlie Brown",
      "created_at": "2025-07-22 12:30:00",
      "comment_count": 4
    },
    {
      "id": 7,
      "title": "What's your take on Personal Finance",
      "author": "Frank White",
      "created_at": "2025-07-21 12:30:00",
      "comment_count": 4
    },
    {
      "id": 6,
      "title": "Beginner's Guide to Gaming Strategies",
      "author": "Grace Hopper",
      "created_at": "2025-07-20 12:30:00",
      "comment_count": 4
    },
    {
      "id": 5,
      "title": "Tips for Fitness Tips",
      "author": "Eve Adams",
      "created_at": "2025-07-19 12:30:00",
      "comment_count": 5
    },
    {
      "id": 4,
      "title": "Review of Book Reviews",
      "author": "Jack Black",
      "created_at": "2025-07-18 12:30:00",
      "comment_count": 4
    },
    {
      "id": 3,
      "title": "The Future of Travel Destinations",
      "author": "Karen Miller",
      "created_at": "2025-07-17 12:30:00",
      "comment_count": 4
    },
    {
      "id": 2,
      "title": "Seeking Advice on Cooking Recipes",
      "author": "Ivy Green",
      "created_at": "2025-07-16 12:30:00",
      "comment_count": 4
    },
    {
      "id": 1,
      "title": "Discussion: Tech Gadgets",
      "author": "Diana Prince",
      "created_at": "2025-07-15 12:30:00",
      "comment_count": 0
    }
]

export const postDetails: PostDetail[] = [
    {
      "post": {
        "id": 12,
        "title": "Discussion: Photography Basics",
        "author": "Olivia Rodrigo",
        "content": "Does anyone have recommendations for Photography Basics? I'm planning to dive deeper into it and could use some guidance on tools or methodologies.",
        "created_at": "2025-07-26 12:30:00"
      },
      "comments": [
        {
          "id": 43,
          "author": "Bob Johnson",
          "content": "I agree! Looking forward to more.",
          "created_at": "2025-07-26 13:30:00"
        },
        {
          "id": 44,
          "author": "Liam Neeson",
          "content": "I've had a similar experience. Much appreciated!",
          "created_at": "2025-07-27 05:30:00"
        }
      ]
    },
    {
      "post": {
        "id": 11,
        "title": "Review of Local Events",
        "author": "Mia Khalifa",
        "content": "I've been thinking a lot about Local Events lately, especially regarding its impact on daily life. What are your thoughts on this? Are there any aspects I might be overlooking?",
        "created_at": "2025-07-25 12:30:00"
      },
      "comments": [
        {
          "id": 39,
          "author": "Frank White",
          "content": "I'm not sure about that. Thanks for the detailed explanation.",
          "created_at": "2025-07-25 13:30:00"
        },
        {
          "id": 40,
          "author": "Harry Potter",
          "content": "I agree! It's a complex issue.",
          "created_at": "2025-07-26 01:30:00"
        },
        {
          "id": 41,
          "author": "Grace Hopper",
          "content": "Have you considered Looking forward to more.",
          "created_at": "2025-07-26 09:30:00"
        },
        {
          "id": 42,
          "author": "Bob Johnson",
          "content": "I agree! This is exactly what I needed.",
          "created_at": "2025-07-27 00:30:00"
        }
      ]
    },
    {
      "post": {
        "id": 10,
        "title": "My Experience with Environmental Issues",
        "author": "Harry Potter",
        "content": "Just wanted to share my recent experience with Environmental Issues. It was quite challenging but ultimately rewarding. I've learned a few things that might be helpful to others.",
        "created_at": "2025-07-24 12:30:00"
      },
      "comments": [
        {
          "id": 34,
          "author": "Jack Black",
          "content": "I'm not sure about that. Keep up the good work!",
          "created_at": "2025-07-24 13:30:00"
        },
        {
          "id": 35,
          "author": "Frank White",
          "content": "Thanks for sharing! Keep up the good work!",
          "created_at": "2025-07-25 01:30:00"
        },
        {
          "id": 36,
          "author": "Frank White",
          "content": "I'm not sure about that. Very insightful.",
          "created_at": "2025-07-25 09:30:00"
        },
        {
          "id": 37,
          "author": "Karen Miller",
          "content": "Have you considered Definitely something to think about.",
          "created_at": "2025-07-26 00:30:00"
        },
        {
          "id": 38,
          "author": "Alice Smith",
          "content": "I'm not sure about that. It's a complex issue.",
          "created_at": "2025-07-26 12:30:00"
        }
      ]
    },
    {
      "post": {
        "id": 9,
        "title": "Question about Pet Care",
        "author": "Liam Neeson",
        "content": "Hey everyone, I'm looking for some insights on Pet Care. Specifically, I'm trying to understand the best practices for getting started. Any advice or resources would be greatly appreciated!",
        "created_at": "2025-07-23 12:30:00"
      },
      "comments": [
        {
          "id": 30,
          "author": "Jack Black",
          "content": "Have you considered Very insightful.",
          "created_at": "2025-07-23 13:30:00"
        },
        {
          "id": 31,
          "author": "Alice Smith",
          "content": "I'm not sure about that. Thanks for the detailed explanation.",
          "created_at": "2025-07-24 01:30:00"
        },
        {
          "id": 32,
          "author": "Alice Smith",
          "content": "I'm not sure about that. Much appreciated!",
          "created_at": "2025-07-24 09:30:00"
        },
        {
          "id": 33,
          "author": "Frank White",
          "content": "Thanks for sharing! Keep up the good work!",
          "created_at": "2025-07-25 00:30:00"
        }
      ]
    },
    {
      "post": {
        "id": 8,
        "title": "Tips for DIY Projects",
        "author": "Charlie Brown",
        "content": "Found an interesting article about DIY Projects today. It discusses some innovative approaches. What do you think about the points raised?",
        "created_at": "2025-07-22 12:30:00"
      },
      "comments": [
        {
          "id": 26,
          "author": "Noah Centineo",
          "content": "I agree! Much appreciated!",
          "created_at": "2025-07-22 13:30:00"
        },
        {
          "id": 27,
          "author": "Mia Khalifa",
          "content": "I'm not sure about that. This is exactly what I needed.",
          "created_at": "2025-07-23 01:30:00"
        },
        {
          "id": 28,
          "author": "Ivy Green",
          "content": "I'm not sure about that. Very insightful.",
          "created_at": "2025-07-23 09:30:00"
        },
        {
          "id": 29,
          "author": "Bob Johnson",
          "content": "I agree! Looking forward to more.",
          "created_at": "2025-07-24 00:30:00"
        }
      ]
    },
    {
      "post": {
        "id": 7,
        "title": "What's your take on Personal Finance",
        "author": "Frank White",
        "content": "Hey everyone, I'm looking for some insights on Personal Finance. Specifically, I'm trying to understand the best practices for getting started. Any advice or resources would be greatly appreciated!",
        "created_at": "2025-07-21 12:30:00"
      },
      "comments": [
        {
          "id": 22,
          "author": "Jack Black",
          "content": "I'm not sure about that. Very insightful.",
          "created_at": "2025-07-21 13:30:00"
        },
        {
          "id": 23,
          "author": "Alice Smith",
          "content": "I'm not sure about that. Definitely something to think about.",
          "created_at": "2025-07-22 01:30:00"
        },
        {
          "id": 24,
          "author": "Karen Miller",
          "content": "I'm not sure about that. Much appreciated!",
          "created_at": "2025-07-22 09:30:00"
        },
        {
          "id": 25,
          "author": "Noah Centineo",
          "content": "I'm not sure about that. This is exactly what I needed.",
          "created_at": "2025-07-23 00:30:00"
        }
      ]
    },
    {
      "post": {
        "id": 6,
        "title": "Beginner's Guide to Gaming Strategies",
        "author": "Grace Hopper",
        "content": "Found an interesting article about Gaming Strategies today. It discusses some innovative approaches. What do you think about the points raised?",
        "created_at": "2025-07-20 12:30:00"
      },
      "comments": [
        {
          "id": 18,
          "author": "Karen Miller",
          "content": "That's a great point. Much appreciated!",
          "created_at": "2025-07-20 13:30:00"
        },
        {
          "id": 19,
          "author": "Liam Neeson",
          "content": "I agree! Very insightful.",
          "created_at": "2025-07-21 01:30:00"
        },
        {
          "id": 20,
          "author": "Diana Prince",
          "content": "I'm not sure about that. This is exactly what I needed.",
          "created_at": "2025-07-21 09:30:00"
        },
        {
          "id": 21,
          "author": "Charlie Brown",
          "content": "I'm not sure about that. It's a complex issue.",
          "created_at": "2025-07-22 00:30:00"
        }
      ]
    },
    {
      "post": {
        "id": 5,
        "title": "Tips for Fitness Tips",
        "author": "Eve Adams",
        "content": "Hey everyone, I'm looking for some insights on Fitness Tips. Specifically, I'm trying to understand the best practices for getting started. Any advice or resources would be greatly appreciated!",
        "created_at": "2025-07-19 12:30:00"
      },
      "comments": [
        {
          "id": 13,
          "author": "Olivia Rodrigo",
          "content": "I'm not sure about that. Very insightful.",
          "created_at": "2025-07-19 13:30:00"
        },
        {
          "id": 14,
          "author": "Noah Centineo",
          "content": "I'm not sure about that. Very insightful.",
          "created_at": "2025-07-20 01:30:00"
        },
        {
          "id": 15,
          "author": "Noah Centineo",
          "content": "I'm not sure about that. Keep up the good work!",
          "created_at": "2025-07-20 09:30:00"
        },
        {
          "id": 16,
          "author": "Harry Potter",
          "content": "That's a great point. Looking forward to more.",
          "created_at": "2025-07-21 00:30:00"
        },
        {
          "id": 17,
          "author": "Liam Neeson",
          "content": "Thanks for sharing! Keep up the good work!",
          "created_at": "2025-07-21 12:30:00"
        }
      ]
    },
    {
      "post": {
        "id": 4,
        "title": "Review of Book Reviews",
        "author": "Jack Black",
        "content": "I've been thinking a lot about Book Reviews lately, especially regarding its impact on daily life. What are your thoughts on this? Are there any aspects I might be overlooking?",
        "created_at": "2025-07-18 12:30:00"
      },
      "comments": [
        {
          "id": 9,
          "author": "Olivia Rodrigo",
          "content": "I agree! Much appreciated!",
          "created_at": "2025-07-18 13:30:00"
        },
        {
          "id": 10,
          "author": "Alice Smith",
          "content": "I'm not sure about that. Definitely something to think about.",
          "created_at": "2025-07-19 01:30:00"
        },
        {
          "id": 11,
          "author": "Noah Centineo",
          "content": "I'm not sure about that. This is exactly what I needed.",
          "created_at": "2025-07-19 09:30:00"
        },
        {
          "id": 12,
          "author": "Karen Miller",
          "content": "I agree! Looking forward to more.",
          "created_at": "2025-07-20 00:30:00"
        }
      ]
    },
    {
      "post": {
        "id": 3,
        "title": "The Future of Travel Destinations",
        "author": "Karen Miller",
        "content": "Found an interesting article about Travel Destinations today. It discusses some innovative approaches. What do you think about the points raised?",
        "created_at": "2025-07-17 12:30:00"
      },
      "comments": [
        {
          "id": 5,
          "author": "Noah Centineo",
          "content": "I'm not sure about that. It's a complex issue.",
          "created_at": "2025-07-17 13:30:00"
        },
        {
          "id": 6,
          "author": "Alice Smith",
          "content": "I'm not sure about that. This is exactly what I needed.",
          "created_at": "2025-07-18 01:30:00"
        },
        {
          "id": 7,
          "author": "Grace Hopper",
          "content": "I'm not sure about that. Very insightful.",
          "created_at": "2025-07-18 09:30:00"
        },
        {
          "id": 8,
          "author": "Noah Centineo",
          "content": "I'm not sure about that. Much appreciated!",
          "created_at": "2025-07-19 00:30:00"
        }
      ]
    },
    {
      "post": {
        "id": 2,
        "title": "Seeking Advice on Cooking Recipes",
        "author": "Ivy Green",
        "content": "Hey everyone, I'm looking for some insights on Cooking Recipes. Specifically, I'm trying to understand the best practices for getting started. Any advice or resources would be greatly appreciated!",
        "created_at": "2025-07-16 12:30:00"
      },
      "comments": [
        {
          "id": 1,
          "author": "Frank White",
          "content": "I agree! Keep up the good work!",
          "created_at": "2025-07-16 13:30:00"
        },
        {
          "id": 2,
          "author": "Jack Black",
          "content": "I'm not sure about that. Definitely something to think about.",
          "created_at": "2025-07-17 01:30:00"
        },
        {
          "id": 3,
          "author": "Liam Neeson",
          "content": "I agree! Much appreciated!",
          "created_at": "2025-07-17 09:30:00"
        },
        {
          "id": 4,
          "author": "Grace Hopper",
          "content": "I agree! This is exactly what I needed.",
          "created_at": "2025-07-18 00:30:00"
        }
      ]
    },
    {
      "post": {
        "id": 1,
        "title": "Discussion: Tech Gadgets",
        "author": "Diana Prince",
        "content": "I've been thinking a lot about Tech Gadgets lately, especially regarding its impact on daily life. What are your thoughts on this? Are there any aspects I might be overlooking?",
        "created_at": "2025-07-15 12:30:00"
      },
      "comments": []
    }
]
