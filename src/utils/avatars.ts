import pML from '../assets/images/pirate_m_light_1786375144505.jpg';
import pMM from '../assets/images/pirate_m_medium_1786375153888.jpg';
import pMD from '../assets/images/pirate_m_dark_1786375163662.jpg';
import pFL from '../assets/images/pirate_f_light_1786375172069.jpg';
import pFM from '../assets/images/pirate_f_medium_1786375184798.jpg';
import pFD from '../assets/images/pirate_f_dark_1786375194934.jpg';

import mML from '../assets/images/medieval_m_light_1786375204838.jpg';
import mMM from '../assets/images/medieval_m_medium_1786375215160.jpg';
import mMD from '../assets/images/medieval_m_dark_1786375231121.jpg';
import mFL from '../assets/images/medieval_f_light_1786375241872.jpg';
import mFM from '../assets/images/medieval_f_medium_1786375253392.jpg';
import mFD from '../assets/images/medieval_f_dark_1786375263930.jpg';

import cML from '../assets/images/cyberpunk_m_light_1786375273900.jpg';
import cMM from '../assets/images/cyberpunk_m_medium_1786375284863.jpg';
import cMD from '../assets/images/cyberpunk_m_dark_1786375296240.jpg';
import cFL from '../assets/images/cyberpunk_f_light_1786375305045.jpg';
import cFM from '../assets/images/cyberpunk_f_medium_1786375322131.jpg';
import cFD from '../assets/images/cyberpunk_f_dark_1786375332243.jpg';

import { AvatarClass, AvatarGender, AvatarSkin } from '../types';

export const AVATAR_IMAGES: Record<AvatarClass, Record<AvatarGender, Record<AvatarSkin, string>>> = {
  pirate: {
    male: { light: pML, medium: pMM, dark: pMD },
    female: { light: pFL, medium: pFM, dark: pFD },
  },
  medieval: {
    male: { light: mML, medium: mMM, dark: mMD },
    female: { light: mFL, medium: mFM, dark: mFD },
  },
  cyberpunk: {
    male: { light: cML, medium: cMM, dark: cMD },
    female: { light: cFL, medium: cFM, dark: cFD }
  }
};
