Storybook setup fully working locally
So to start it, you need just clone repo and paste this command in terminal:

npm run storybook


Here is three components (Input, Toast and Sidebar)
Input use property type so yu can choose what you need, in addition there is default value = 'text'
Toast. Uses many props, like id, type, show duration, message, etc, so you can specify your card.
Sidebar. For this component i create another called SidebarItem, for better readability
Sidebar use options props, its an array with objects inside like this

{ 
  options: [
    {
      label: "",
      path: "",
      subOptions: "",
    }
  ],
}

![screenshot.png](./images/01.png)
![screenshot.png](./images/02.png)
![screenshot.png](./images/03.png)
![screenshot.png](./images/04.png)
![screenshot.png](./images/05.png)
![screenshot.png](./images/06.png)
![screenshot.png](./images/07.png)
![screenshot.png](./images/08.png)
![screenshot.png](./images/09.png)
![screenshot.png](./images/010.png)