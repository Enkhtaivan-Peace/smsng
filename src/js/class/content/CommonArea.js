import { mvJs, root } from '../../config';
// PerfectScrollbar
import PerfectScrollbar from 'perfect-scrollbar';

class CommonArea {
  /**
   * Create a Accordion
   * @class Accordion
   * @param {Element} target - 생성 타겟
   * @description accordion 생성
   */
  constructor(target) {
    const el = {
      doc: target
    };

    const selector = {

    };

    const triggerResizeEvent = () => {
      const resizeEvent = window.document.createEvent('UIEvents');
      resizeEvent.initUIEvent('resize', true, false, window, 0);
      window.dispatchEvent(resizeEvent);
    };


    const scrollArr = [];


    [... document.querySelectorAll('.scroll-area')].forEach(element => {
      console.log('1111111');
      scrollArr.push(new PerfectScrollbar(element));
    });

    // // scroll-x
    [... document.querySelectorAll('.scroll-x')].forEach(element => {
      console.log('2222');
      scrollArr.push(new PerfectScrollbar(element));
    });
    
    const contentFixedWidth = 'width=768';
    const contentDeviceWidth = 'width=device-width,initial-scale=1.0,minimum-scale=1.0';
    let timeout = 0;

    const checkResize = (isFixed) => {
      if (isFixed) {
        if (timeout > 60 || window.innerWidth === 768) {
          triggerResizeEvent();
        } else {
          timeout++;
          requestAnimationFrame(() => checkResize(isFixed));
        }
      } else {
        if (timeout > 60 || window.innerWidth !== 768) {
          triggerResizeEvent();
        } else {
          timeout++;
          requestAnimationFrame(() => checkResize(isFixed));
        }
      }
    };
  
    const setResponsive = () => {
      const el = document.querySelector('meta[name="viewport"]');
      const content = el.getAttribute('content');
  
      if ((window.outerWidth < 768 && window.outerWidth > 534) ||
        (window.outerWidth > window.outerHeight &&
          (window.outerWidth >= 768 && window.innerWidth < 768)
        )) {
        if (content !== contentFixedWidth) {
          el.setAttribute('content', contentFixedWidth);
          timeout = 0;
          requestAnimationFrame(() => checkResize(true));
        }
      } else if (!(window.outerWidth > window.outerHeight &&
        content === contentFixedWidth)) {
        if (content !== contentDeviceWidth) {
          el.setAttribute('content', contentDeviceWidth);
          timeout = 0;
          requestAnimationFrame(() => checkResize(false));
        }
      }
    };
  
    const checkOuterWidth = (width) => {
      if (window.outerWidth !== width || timeout >= 120) {
        setResponsive();
      } else {
        timeout++;
        width = window.outerWidth;
        requestAnimationFrame(() => checkOuterWidth(width));
      }
    };
  
    window.addEventListener('resize', setResponsive);
  
    window.addEventListener('orientationchange', () => {
      timeout = 0;
      checkOuterWidth(window.outerWidth);
    });

    const setProperty = () => {

    };

    const init = () => {

    };

    const reInit = () => {

    };

    const load = () => {
      scrollArr.forEach((arr) => {
        arr.update();
      });
    };

    this.load = load;
    // init();
  }
}

//  Accordion  생성
export const commonAreaController = {
  init: (target) => {
    root.weakMap.set(target, new CommonArea());
  },
  load: (target) => {
    root.weakMap.get(target).load();
  }
};


// mvJs.accordion.init = (selector) => {
//   commonAreaController.init(selector);
// };
