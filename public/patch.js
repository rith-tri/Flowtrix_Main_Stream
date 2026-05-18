const fs = require('fs');
const filePath = '/build/programs/server/app/app.js';
let content = fs.readFileSync(filePath, 'utf8');

// Helper function string for reuse
const toArray = (v) => `(Array.isArray(${v})?${v}:typeof ${v}==="string"?[${v}]:Object.keys(${v}||{}))`;

// =====================
// S() = updateActivities — t = fieldNames
// =====================
content = content.replace(
  'if(t.includes("labelIds")&&t.includes("boardId"))',
  `if(${toArray('t')}.includes("labelIds")&&${toArray('t')}.includes("boardId"))`
);
content = content.replace(
  'else t.includes("boardId")&&',
  `else ${toArray('t')}.includes("boardId")&&`
);

// =====================
// C() = cardMove — a = fieldNames
// =====================
content = content.replace(
  'if(a.includes("boardId")&&t.boardId!==s)',
  `if(${toArray('a')}.includes("boardId")&&t.boardId!==s)`
);
content = content.replace(
  'else if(a.includes("listId")&&t.listId!==o||a.includes("swimlaneId")&&t.swimlaneId!==r)',
  `else if(${toArray('a')}.includes("listId")&&t.listId!==o||${toArray('a')}.includes("swimlaneId")&&t.swimlaneId!==r)`
);

// =====================
// A() = cardState — a = fieldNames
// =====================
content = content.replace(
  'if(a.includes("archived"))',
  `if(${toArray('a')}.includes("archived"))`
);

// =====================
// P() = cardMembers — a = fieldNames
// =====================
content = content.replace(
  'if(a.includes("members"))',
  `if(${toArray('a')}.includes("members"))`
);

// =====================
// x() = cardAssignees — a = fieldNames
// =====================
content = content.replace(
  'if(a.includes("assignees"))',
  `if(${toArray('a')}.includes("assignees"))`
);

// =====================
// T() = cardLabels — a = fieldNames
// =====================
content = content.replace(
  'if(a.includes("labelIds"))',
  `if(${toArray('a')}.includes("labelIds"))`
);

fs.writeFileSync(filePath, content);
console.log('All patches applied successfully!');