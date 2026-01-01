import { format } from "date-fns";
import { faker } from "@faker-js/faker";

faker.seed(123);

export const data = [
  {
    id: "1",
    label: "AngelHack",
    image: "/images/servers/angelhack.png",
    color: "#f6339a",
    categories: [
      {
        id: 1,
        label: "SERVER STATS 📊",
        channels: [
          {
            id: 1,
            label: "Members: 5313",
            icon: "PadLock",
            unread: false,
            description: null,
            messages: getMessages(),
          },
        ],
      },
      {
        id: 2,
        label: "◢◤ ROLE CLAIM ◢◤",
        channels: [
          {
            id: 2,
            label: "⌈ 👤 • self-role⌋",
            icon: "HashtagLock",
            unread: false,
            description: null,
          },
        ],
      },
      {
        id: 3,
        label: "◢◤ INFORMATION ◢◤",
        channels: [
          {
            id: 3,
            label: "⌈ ⚠️ • server-rules⌋",
            icon: "HashtagLock",
            unread: true,
            description:
              "By joining this server, you read and respect its rules ⤵",
            messages: getMessages(),
          },
          {
            id: 4,
            label: "⌈🔊 • server-updates⌋",
            icon: "MegaphoneLock",
            unread: false,
            description: "follow",
            messages: getMessages(),
          },
          {
            id: 5,
            label: "⌈✨ • server-booster⌋",
            icon: "HashtagLock",
            unread: true,
            description: null,
            messages: getMessages(),
          },
          {
            id: 6,
            label: "⌈🔗 • official-links⌋",
            icon: "HashtagLock",
            unread: false,
            description: null,
            messages: getMessages(),
          },
          {
            id: 7,
            label: "⌈👑 • about-angelhack⌋",
            icon: "HashtagLock",
            unread: true,
            description: null,
            messages: getMessages(),
          },
          {
            id: 8,
            label: "⌈💬 • general-chat⌋",
            icon: "HashtagLock",
            unread: false,
            description: "The channel for all general banter and content. 🆒",
            messages: getMessages(),
          },
          {
            id: 9,
            label: "⌈💻 • support⌋",
            icon: "HashtagLock",
            unread: true,
            description: null,
            messages: getMessages(),
          },
        ],
      },
    ],
  },
  {
    id: "2",
    label: "Stackup Learn & Earn",
    image: "/images/servers/stackup.png",
    color: "#f6339a",
    categories: [
      {
        id: 4,
        label: "━ Stackies Info ━━━━━━",
        channels: [
          {
            id: 10,
            label: "📌 | important-updates",
            icon: "Megaphone",
            unread: false,
            description: null,
            messages: getMessages(),
          },
        ],
      },
      {
        id: 5,
        label: "━ Stackies Space ━━━━━━",
        channels: [
          { id: 11, label: "💬 | general-chat", unread: true },
          {
            id: 12,
            label: "📚 | learning-resources",
            unread: false,
            description:
              "Know of learning resources you think your fellow Stackies should be aware of? Share them here! For formal advertisements, please contact the StackUp team :)\n\nGeneral rules:-\n If you are sharing an advertisement that you will be getting paid for, please contact the StackUp team for permission first :)\n - If approved, formal advertisements or referral marketing should be indicate clearly with #Ad, #Referral in your message",
            messages: getMessages(),
          },
        ],
      },
      {
        id: 6,
        label: "━ Language + Resources ━━━",
        channels: [
          {
            id: 12,
            label: "☕ | javascript",
            unread: false,
            description: null,
            messages: getMessages(),
          },
          {
            id: 13,
            label: "📶 | html-and-css",
            unread: false,
            description: null,
            messages: getMessages(),
          },
          {
            id: 14,
            label: "🐍 | python-ai-ml",
            unread: true,
            description: null,
            messages: getMessages(),
          },
          {
            id: 15,
            label: "🦸 | rust-and-go",
            unread: true,
            description: null,
            messages: getMessages(),
          },
          {
            id: 16,
            label: "💵 | solidity",
            unread: true,
            description: null,
            messages: getMessages(),
          },
          {
            id: 17,
            label: "⛓️ | blockchain-crypto",
            unread: false,
            description: null,
            messages: getMessages(),
          },
          {
            id: 18,
            label: "🌐 | terminal",
            unread: true,
            description: null,
            messages: getMessages(),
          },
          {
            id: 19,
            label: "🕵️ | ui-ux-opensource",
            unread: true,
            description: null,
            messages: getMessages(),
          },
        ],
      },
    ],
  },
];

function getMessages() {
  return [...Array(faker.number.int({ min: 7, max: 25 }))]
    .map(() => {
      let user = faker.internet.username();
      let avatarUrl = `/avatars/${faker.number.int({
        min: 0,
        max: 25,
      })}.jpg`;

      return [...Array(faker.number.int({ min: 1, max: 4 }))].map(() => ({
        id: faker.number.int(),
        user,
        avatarUrl,
        date: format(new Date(faker.date.past()), "MM/dd/yyyy"),
        text: faker.lorem.sentences(3),
      }));
    })
    .flat();
}
