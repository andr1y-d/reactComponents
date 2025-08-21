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


![Знімок екрана 2025-08-21 о 15.47.24.png](../../../../var/folders/xc/szyy188102s1m_vg5dctk68c0000gn/T/TemporaryItems/NSIRD_screencaptureui_5RieBN/%D0%97%D0%BD%D1%96%D0%BC%D0%BE%D0%BA%20%D0%B5%D0%BA%D1%80%D0%B0%D0%BD%D0%B0%202025-08-21%20%D0%BE%2015.47.24.png)
![Знімок екрана 2025-08-21 о 15.47.42.png](../../../../var/folders/xc/szyy188102s1m_vg5dctk68c0000gn/T/TemporaryItems/NSIRD_screencaptureui_gFCRai/%D0%97%D0%BD%D1%96%D0%BC%D0%BE%D0%BA%20%D0%B5%D0%BA%D1%80%D0%B0%D0%BD%D0%B0%202025-08-21%20%D0%BE%2015.47.42.png)
![Знімок екрана 2025-08-21 о 15.47.56.png](../../../../var/folders/xc/szyy188102s1m_vg5dctk68c0000gn/T/TemporaryItems/NSIRD_screencaptureui_KRE0C9/%D0%97%D0%BD%D1%96%D0%BC%D0%BE%D0%BA%20%D0%B5%D0%BA%D1%80%D0%B0%D0%BD%D0%B0%202025-08-21%20%D0%BE%2015.47.56.png)
![Знімок екрана 2025-08-21 о 15.48.10.png](../../../../var/folders/xc/szyy188102s1m_vg5dctk68c0000gn/T/TemporaryItems/NSIRD_screencaptureui_yNqw49/%D0%97%D0%BD%D1%96%D0%BC%D0%BE%D0%BA%20%D0%B5%D0%BA%D1%80%D0%B0%D0%BD%D0%B0%202025-08-21%20%D0%BE%2015.48.10.png)

![Знімок екрана 2025-08-21 о 15.48.27.png](../../../../var/folders/xc/szyy188102s1m_vg5dctk68c0000gn/T/TemporaryItems/NSIRD_screencaptureui_M2vmhc/%D0%97%D0%BD%D1%96%D0%BC%D0%BE%D0%BA%20%D0%B5%D0%BA%D1%80%D0%B0%D0%BD%D0%B0%202025-08-21%20%D0%BE%2015.48.27.png)
![Знімок екрана 2025-08-21 о 15.48.39.png](../../../../var/folders/xc/szyy188102s1m_vg5dctk68c0000gn/T/TemporaryItems/NSIRD_screencaptureui_D76Sy1/%D0%97%D0%BD%D1%96%D0%BC%D0%BE%D0%BA%20%D0%B5%D0%BA%D1%80%D0%B0%D0%BD%D0%B0%202025-08-21%20%D0%BE%2015.48.39.png)
![Знімок екрана 2025-08-21 о 15.48.51.png](../../../../var/folders/xc/szyy188102s1m_vg5dctk68c0000gn/T/TemporaryItems/NSIRD_screencaptureui_gEXrb6/%D0%97%D0%BD%D1%96%D0%BC%D0%BE%D0%BA%20%D0%B5%D0%BA%D1%80%D0%B0%D0%BD%D0%B0%202025-08-21%20%D0%BE%2015.48.51.png)
![Знімок екрана 2025-08-21 о 15.49.02.png](../../../../var/folders/xc/szyy188102s1m_vg5dctk68c0000gn/T/TemporaryItems/NSIRD_screencaptureui_p0QM2d/%D0%97%D0%BD%D1%96%D0%BC%D0%BE%D0%BA%20%D0%B5%D0%BA%D1%80%D0%B0%D0%BD%D0%B0%202025-08-21%20%D0%BE%2015.49.02.png)

![Знімок екрана 2025-08-21 о 15.49.16.png](../../../../var/folders/xc/szyy188102s1m_vg5dctk68c0000gn/T/TemporaryItems/NSIRD_screencaptureui_DGBElK/%D0%97%D0%BD%D1%96%D0%BC%D0%BE%D0%BA%20%D0%B5%D0%BA%D1%80%D0%B0%D0%BD%D0%B0%202025-08-21%20%D0%BE%2015.49.16.png)
![Знімок екрана 2025-08-21 о 15.49.28.png](../../../../var/folders/xc/szyy188102s1m_vg5dctk68c0000gn/T/TemporaryItems/NSIRD_screencaptureui_1WI8FL/%D0%97%D0%BD%D1%96%D0%BC%D0%BE%D0%BA%20%D0%B5%D0%BA%D1%80%D0%B0%D0%BD%D0%B0%202025-08-21%20%D0%BE%2015.49.28.png)
![Знімок екрана 2025-08-21 о 15.49.39.png](../../../../var/folders/xc/szyy188102s1m_vg5dctk68c0000gn/T/TemporaryItems/NSIRD_screencaptureui_cWsYAE/%D0%97%D0%BD%D1%96%D0%BC%D0%BE%D0%BA%20%D0%B5%D0%BA%D1%80%D0%B0%D0%BD%D0%B0%202025-08-21%20%D0%BE%2015.49.39.png)
![Знімок екрана 2025-08-21 о 15.49.49.png](../../../../var/folders/xc/szyy188102s1m_vg5dctk68c0000gn/T/TemporaryItems/NSIRD_screencaptureui_gEMfqs/%D0%97%D0%BD%D1%96%D0%BC%D0%BE%D0%BA%20%D0%B5%D0%BA%D1%80%D0%B0%D0%BD%D0%B0%202025-08-21%20%D0%BE%2015.49.49.png)