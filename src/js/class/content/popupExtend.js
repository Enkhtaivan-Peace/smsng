import { mvJs, root } from '../../config';
import { popupController } from '../../class/library/Popup';
// PerfectScrollbar
import PerfectScrollbar from 'perfect-scrollbar';


//  Accordion  생성
export const popupExtendController = {
  init: () => {
    const open = popupController.open;
    popupController.open = (selector) => {
      const el = document.querySelector(selector);
      if (!el) {
        return;
      }
      const scrollY = el.querySelector('.scroll-area');
      const scrollX = el.querySelector('.scroll-x');

      // console.log('scrollY ', scrollY, ' ', scrollX);

      if (scrollX) {
        new PerfectScrollbar(scrollX);
      }

      if (scrollY) {
        new PerfectScrollbar(scrollY);
      }

      open(selector);
    };
    // new CommonArea();
  }
};

