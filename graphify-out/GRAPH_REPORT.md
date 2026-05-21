# Graph Report - Fashion-mobile-app  (2026-05-21)

## Corpus Check
- 47 files · ~43,789 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 82 nodes · 41 edges · 3 communities detected
- Extraction: 88% EXTRACTED · 12% INFERRED · 0% AMBIGUOUS · INFERRED: 5 edges (avg confidence: 0.8)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- [[_COMMUNITY_Community 0|Community 0]]
- [[_COMMUNITY_Community 1|Community 1]]
- [[_COMMUNITY_Community 3|Community 3]]

## God Nodes (most connected - your core abstractions)
1. `useThemeColor()` - 4 edges
2. `useColorScheme()` - 3 edges
3. `useApp()` - 2 edges
4. `now()` - 2 edges
5. `sendMessage()` - 2 edges
6. `ProductDetail()` - 2 edges
7. `ThemedText()` - 2 edges
8. `ThemedView()` - 2 edges
9. `ParallaxScrollView()` - 2 edges

## Surprising Connections (you probably didn't know these)
- `useApp()` --calls--> `ProductDetail()`  [INFERRED]
  context/AppContext.tsx → app/product/[id].tsx
- `ThemedText()` --calls--> `useThemeColor()`  [INFERRED]
  components/ThemedText.tsx → hooks/useThemeColor.ts
- `ThemedView()` --calls--> `useThemeColor()`  [INFERRED]
  components/ThemedView.tsx → hooks/useThemeColor.ts
- `ParallaxScrollView()` --calls--> `useColorScheme()`  [INFERRED]
  components/ParallaxScrollView.tsx → hooks/useColorScheme.web.ts
- `useColorScheme()` --calls--> `useThemeColor()`  [INFERRED]
  hooks/useColorScheme.web.ts → hooks/useThemeColor.ts

## Communities

### Community 0 - "Community 0"
Cohesion: 0.2
Nodes (5): ParallaxScrollView(), ThemedText(), ThemedView(), useColorScheme(), useThemeColor()

### Community 1 - "Community 1"
Cohesion: 0.4
Nodes (2): useApp(), ProductDetail()

### Community 3 - "Community 3"
Cohesion: 1.0
Nodes (2): now(), sendMessage()

## Knowledge Gaps
- **Thin community `Community 1`** (5 nodes): `[id].tsx`, `AppProvider()`, `AppContext.tsx`, `useApp()`, `ProductDetail()`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Community 3`** (3 nodes): `chat.tsx`, `now()`, `sendMessage()`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Are the 3 inferred relationships involving `useThemeColor()` (e.g. with `ThemedText()` and `ThemedView()`) actually correct?**
  _`useThemeColor()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **Are the 2 inferred relationships involving `useColorScheme()` (e.g. with `ParallaxScrollView()` and `useThemeColor()`) actually correct?**
  _`useColorScheme()` has 2 INFERRED edges - model-reasoned connections that need verification._