type bingeablePointsText = {
    title : string,
    body : string
}

type bingeablePointsData = {
    image : string,
    content : bingeablePointsText
}

export const frontEndPoints : bingeablePointsData[] = [
    {
        image : '/mobile-app-2.png',
        content: {
                title : 'React Native ',
                body : "I developed a mobile application using React Native, focusing on clean UI and smooth user interactions. The app is fully responsive and works on both Android and iOS. It also integrates modern APIs and real-time functionalities for an efficient user experience."
            }
    },
    {
        image : '/mobile-app-5.webp',
        content : {
            title : 'flutter',
            body : "Developed a cross-platform mobile application using Flutter with a clean, scalable architecture and smooth UI animations. The app runs seamlessly on both Android and iOS, offering fast performance and an intuitive user experience."
        }
    },
    {
        image : '/mobile-app-3.png',
        content : {
            title : 'Xamarin',
            body : "Developed a cross-platform mobile application using Xamarin, delivering a consistent native experience on both Android and iOS. Implemented clean architecture, smooth UI components, and optimized performance for real-world usability."
        }
    },
    {
        image : '/mobile-app-4.jpg',
        content : {
            title : 'ionic',
            body : "Developed a cross-platform mobile application using Ionic, delivering a clean UI and seamless performance across Android and iOS. Implemented reusable components, smooth navigation, and optimized app performance for real-world use."
        }
    }
]

export const backendData : bingeablePointsData[] = [
    {
        image : '/web.PNG',
        content : {
            title : 'HTML CSS & JS',
            body : "I build responsive, modern, and user-friendly web interfaces using HTML, CSS, and JavaScriptFocused on pixel-perfect UI, smooth animations, and clean, maintainable code.Turning ideas into fast interactive websites with  strong emphasis on performance and UX."
        }
    },
    {
        image : "/web-1.PNG",
        content : {
            title : "react.js",
            body : "I specialize in building modern, responsive, and high-performance web applications using React.With clean component architecture and optimized state management, I craft seamless user experiences.Passionate about front-end innovation, UI animations, and delivering pixel-perfect designs."
        }
    },
    {
        image : "/web-2.png",
        content : {
            title : "bootsrap & tailwind",
            body : "I build modern, responsive web interfaces using a powerful mix of Bootstrap’s component system and Tailwind’s utility-first styling. With clean layouts, reusable UI patterns, and custom themes, I ensure fast and pixel-perfect results. My focus is always on speed, scalability, and delivering seamless user experiences across all screen sizes."
        }
    },
    {
        image : "/web-3.jpg",
        content : {
            title : "wordpress",
            body : "I design and develop professional WordPress websites tailored for performance, security, and brand identity. From custom themes and plugins to SEO-optimized layouts and eCommerce sites, I bring ideas to life with clean structure and smooth UX. My workflow focuses on speed, scalability, and delivering fully-manageable websites clients can update effortlessly."
        }
    },
]