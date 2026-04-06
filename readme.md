# Lesson 27. Slider via Functions

## Grade
Please use best practises, clean code and correct structure for reusing part of code. Please read to remind yoursels Best practices in lesson 21. Also you have useful links with patterns and etc.
* **-10 points** - Slider has bugs and doesn't work
* **-5 points** - Bad code without best practices like (reuse code, separate logic parts), incorrect logic of function, incorrect naming conventions and etc.
* **-2 points** - Small issues

## Diagram
[Download](https://gitlab.com/dmytroivanishin/fullstack/-/raw/main/lesson-27/diagram/slider.html?ref_type=heads&inline=false)

## Patterns
* [Module Pattern](https://www.digitalocean.com/community/conceptual-articles/module-design-pattern-in-javascript)
* [Revealing Module Pattern](https://www.digitalocean.com/community/conceptual-articles/module-design-pattern-in-javascript)
* [State](https://refactoring.guru/uk/design-patterns/state)
* [Facade](https://refactoring.guru/uk/design-patterns/facade)
* SOLID | Single Responsibility Principle & Open/Closed
    * [Article 1](https://strapi.io/blog/solid-design-principles-javascript-typescript-guide)
    * [Article 2](https://www.digitalocean.com/community/conceptual-articles/s-o-l-i-d-the-first-five-principles-of-object-oriented-design)
    * [Video](https://youtu.be/A6wEkG4B38E)

## Refactoring approaches
* [Encapsulate field](https://refactoring.guru/uk/encapsulate-field)
* [Encapsulate collection](https://refactoring.guru/uk/encapsulate-collection)
* [Extract method](https://refactoring.guru/extract-method)
* [Add parameter](https://refactoring.guru/uk/add-parameter)
* [Method name](https://refactoring.guru/uk/rename-method)
* [Separate query from modifier](https://refactoring.guru/uk/separate-query-from-modifier)

## Events

[All events](https://developer.mozilla.org/en-US/docs/Web/API/Element#events)

* [click](https://developer.mozilla.org/en-US/docs/Web/API/Element/click_event)
* [mousedown](https://developer.mozilla.org/en-US/docs/Web/API/Element/mousedown_event)
* [mouseup](https://developer.mozilla.org/en-US/docs/Web/API/Element/mouseup_event)
* [touchstart](https://developer.mozilla.org/en-US/docs/Web/API/Element/touchstart_event)
* [touchend](https://developer.mozilla.org/en-US/docs/Web/API/Element/touchend_event)
* [keyup](https://developer.mozilla.org/en-US/docs/Web/API/Element/keyup_event)

# Slider (Prototype Version)

This version of the slider is implemented using JavaScript prototypes and inheritance.

Features
- Navigation buttons (prev / next)
- Play / pause autoplay
- Slide indicators (points)
- Keyboard navigation (← →)
- Swipe / drag support
- Autoplay with configurable interval

Technologies
- JavaScript (ES5, Prototype-based OOP)
- HTML5
- CSS3

Architecture
- `BaseSlider` — contains core slider logic
- `TouchSlider` — extends BaseSlider and adds swipe functionality
- Inheritance is implemented using `Object.create()`

Configuration
Example:
new TouchSlider("#slider", {
  autoplay: true,
  interval: 1500,
  showPoints: true,
  showArrows: true,
  showPlayButton: true
});


---

## `slider-class`
# Slider (Class Version)

This version of the slider is implemented using modern JavaScript classes and inheritance.

## Features
- Navigation buttons (prev / next)
- Play / pause autoplay
- Slide indicators (points)
- Keyboard navigation (← →)
- Swipe / drag support
- Autoplay with configurable interval
- Pause on hover (NEW)

## Technologies
- JavaScript (ES6 Classes)
- HTML5
- CSS3

## Architecture
- `Slider` — base class with core functionality
- `AdvancedSlider` — extends Slider and adds:
  - Swipe support
  - Pause on hover

## Configuration
Example:
new AdvancedSlider("#slider", {
  autoplay: true,
  interval: 1500,
  showPoints: true,
  showArrows: true,
  showPlayButton: true,
  pauseOnHover: true
});