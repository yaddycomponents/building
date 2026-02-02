# useRef Examples - Building 3

## Real DOM Access Use Cases

### **Room 1A ^ - Measure DOM Element**
```jsx
const bulbRef = useRef(null)

const measureBulb = () => {
  const rect = bulbRef.current.getBoundingClientRect()
  // Get actual width and height from DOM
  console.log(rect.width, rect.height)
}
```
**Use Case:** Get element dimensions, positions, or other DOM properties

---

### **Room 2B ^ - Direct Style Manipulation**
```jsx
const bulbRef = useRef(null)

const changeColor = (color) => {
  bulbRef.current.style.background = color
  // Changes DOM directly - NO React re-render!
}
```
**Use Case:** Performance optimization, third-party library integration

---

### **Room 3C ^ - Scroll Into View**
```jsx
const roomRef = useRef(null)

const scrollToRoom = () => {
  roomRef.current.scrollIntoView({
    behavior: 'smooth',
    block: 'center'
  })
}
```
**Use Case:** Accessibility, navigation, focus management

---

## Key Points:

✅ **useRef gives direct DOM access**
✅ **Changes don't trigger re-renders**
✅ **Perfect for:** focus, scroll, measure, animate
❌ **Don't use for:** UI state that needs rendering
