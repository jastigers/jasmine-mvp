// next/navigation 자리에 들어간다. 웹의 "/home?new=1"은 랜딩페이지에서만 오므로 토스에서는 늘 비어 있다.

const EMPTY = new URLSearchParams();
export const useSearchParams = () => EMPTY;
