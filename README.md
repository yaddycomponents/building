# Building Power Management System

## 🎯 Teaching Project - Day 1: "The Pain of Duplication"

This project is **intentionally poorly designed** to teach React concepts through experience!

---

## 📁 Project Structure

```
power-management-app/
├── src/
│   ├── App.jsx           # Main circuit breaker (state: mainPowerOn)
│   ├── Building1.jsx     # 3 floors, 9 rooms (ALL DUPLICATED)
│   ├── Building2.jsx     # 3 floors, 9 rooms (ALL DUPLICATED)
│   ├── Building3.jsx     # 3 floors, 9 rooms (ALL DUPLICATED)
│   └── App.css           # Pure CSS styling
├── package.json
└── README.md
```

**Total:** 3 buildings × 3 floors × 3 rooms = **27 individual room components**
**ALL COPY-PASTED CODE! 🤯**

---

## 🚀 How to Run

```bash
cd power-management-app
npm install
npm run dev
```

Open http://localhost:5173

---

## 📚 Teaching Strategy

### **Day 1: Show the Pain** (Today)
Students experience the duplication problem:

1. **Open `Building1.jsx`** and scroll down
   - See 9 nearly identical room functions (Room1A, Room1B, Room1C, etc.)
   - Same code, different names
   - Change one bug → must fix in 27 places!

2. **Challenge:** "Add a brightness slider to each room"
   - Students must edit 27 components 😱
   - Copy-paste errors inevitable
   - "This is tedious and error-prone!"

3. **Questions to Ask:**
   - "What if we need to change the button color?"
   - "What if we add a new feature to rooms?"
   - "How many places would you need to edit?"

**Goal:** Students FEEL frustrated with duplication

---

### **Day 2: The Solution** (Tomorrow - Your Teammate)
Introduce reusable components and state lifting:

#### **Step 1: Create Reusable Room Component**
```jsx
// NEW: components/Room.jsx
function Room({ roomNumber, mainPowerOn }) {
  const [lightOn, setLightOn] = useState(false)

  return (
    <div className="room">
      <div className="room-header">Room {roomNumber}</div>
      <div className={`bulb ${lightOn && mainPowerOn ? 'on' : 'off'}`}>💡</div>
      <button onClick={() => setLightOn(!lightOn)} disabled={!mainPowerOn}>
        {lightOn ? 'Turn OFF' : 'Turn ON'}
      </button>
    </div>
  )
}
```

#### **Step 2: Refactor Floor Component**
```jsx
// Before: 3 separate Room components
<Room1A_Floor1_Building1 mainPowerOn={mainPowerOn} />
<Room1B_Floor1_Building1 mainPowerOn={mainPowerOn} />
<Room1C_Floor1_Building1 mainPowerOn={mainPowerOn} />

// After: Reusable component with props
<Room roomNumber="1A" mainPowerOn={mainPowerOn} />
<Room roomNumber="1B" mainPowerOn={mainPowerOn} />
<Room roomNumber="1C" mainPowerOn={mainPowerOn} />
```

**Students realize:** "One component = one place to edit!"

---

## 🎓 Key Concepts Demonstrated

### **1. Prop Drilling** (Current Implementation)
```
App (mainPowerOn state)
  ↓ prop: mainPowerOn
Building1
  ↓ prop: mainPowerOn
Floor1_Building1
  ↓ prop: mainPowerOn
Room1A_Floor1_Building1
```

**Show students:** Props must be passed through every level

---

### **2. State Management**
- **App.jsx:** Global state (`mainPowerOn`)
- **Building components:** No state, just pass props down
- **Floor components:** No state, just pass props down
- **Room components:** Local state (`lightOn`)

**Ask:** "Why is `mainPowerOn` at the top but `lightOn` in each room?"

---

### **3. Code Duplication Problems**
Count the duplicated code:
- 3 Building files (Building1, Building2, Building3)
- 9 Floor functions per building × 3 = 27 floor functions
- 3 Room functions per floor × 9 = **27 room functions**
- Each room has 20+ lines of identical code

**Total duplicated lines:** ~600+ lines that could be ~50 lines!

---

## 🔧 Features That Work

✅ **Main Circuit Breaker**
- Toggle main power ON/OFF
- Disables all buildings/floors/rooms when OFF

✅ **Individual Room Control**
- Each room has independent light state
- Button disabled when no power
- Visual feedback (glowing bulb animation)

✅ **Prop Drilling Demonstration**
- Props flow: App → Building → Floor → Room
- Students can trace the data flow

---

## 📝 Student Exercises

### **Exercise 1: Find the Pattern**
Ask students:
1. Open `Building1.jsx`, `Building2.jsx`, `Building3.jsx`
2. Are they identical? (Spoiler: Yes!)
3. How would you make them reusable?

### **Exercise 2: Add a Feature**
"Add a wattage display (60W) to every room"
- Students must edit 27 room components
- This drives home the pain!

### **Exercise 3: Find the Bug**
Hide a bug in Room2B_Floor1_Building1:
```jsx
// Bug: Always shows "Light OFF" even when on
<div className="room-status">○ Light OFF</div>
```

Challenge: "Fix the bug in ALL rooms"
- Shows why bugs in duplicated code are dangerous

---

## 🎯 Tomorrow's Refactoring Goals

Your teammate will show:

### **Goal 1: Create Reusable Components**
- `Room.jsx` (reusable room)
- `Floor.jsx` (reusable floor)
- `Building.jsx` (reusable building)

### **Goal 2: Use Props Effectively**
```jsx
<Building buildingNumber={1} mainPowerOn={mainPowerOn} />
<Building buildingNumber={2} mainPowerOn={mainPowerOn} />
<Building buildingNumber={3} mainPowerOn={mainPowerOn} />
```

### **Goal 3: State Lifting**
- Show when to lift state up
- Show when to keep state local

### **Goal 4: Mapping Over Data**
```jsx
const buildings = [1, 2, 3]
buildings.map(num => <Building key={num} buildingNumber={num} />)
```

---

## 💡 Teaching Tips

### **What to Emphasize Day 1:**
- "This code works, but it's hard to maintain"
- "Imagine adding a feature to 27 components"
- "This is why we need reusable components"

### **Questions to Ask:**
- "How long would it take to add brightness control?"
- "What happens if we make a typo while copy-pasting?"
- "Is there a better way?"

### **What NOT to Do Day 1:**
- Don't fix it yet!
- Let students struggle a bit
- The pain makes the solution valuable

---

## 🎨 Visual Design

Pure CSS with:
- Glowing bulb animation when lights are ON
- Grayscale filter when no power
- Responsive grid layout
- Color-coded power states

---

## 📊 Statistics

- **Lines of Code:** ~700+
- **Duplicated Code:** ~85%
- **Components:** 40+ (all similar)
- **Maintainability:** 💀 Terrible (intentionally!)

**After Refactoring:**
- **Lines of Code:** ~150
- **Duplicated Code:** 0%
- **Components:** 4 reusable
- **Maintainability:** ✅ Excellent

---

## 🚀 Next Steps for Tomorrow

1. **Identify Patterns:** What's the same in all rooms/floors/buildings?
2. **Extract Components:** Create `Room.jsx`, `Floor.jsx`, `Building.jsx`
3. **Use Props:** Pass data instead of hardcoding
4. **Use Arrays:** Map over data instead of repeating JSX
5. **Celebrate:** 700 lines → 150 lines!

---

## 🎓 Learning Outcomes

Students will understand:
- ✅ Why code reusability matters
- ✅ How props pass data down
- ✅ When to lift state up
- ✅ Component composition patterns
- ✅ The DRY principle (Don't Repeat Yourself)

**Most importantly:** They'll WANT to learn the solution because they experienced the problem!

---

## 📌 Remember

> "The best way to teach good practices is to first show bad practices and let students feel the pain."

Good luck with your teaching! 🎉
# building
