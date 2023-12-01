import Script from "next/script";

/**
 * @module GoogleAnalytics
 * @type {React.FC}
 * @description This component is used to add Google Analytics tracking to a website. It takes a `ga_id` prop which is the Google Analytics tracking ID. The component will load the Google Analytics script and initialize the tracking code with the provided ID.
 * 
 * @requires module:Script
 * 
 * @example
 * <GoogleAnalytics ga_id="UA-12345678-1" />
 */
const GoogleAnalytics = ({ ga_id }: { ga_id: string }) => (
  <>
    <Script
      async
      src={`https://www.googletagmanager.com/gtag/js? 
      id=${ga_id}`}
    ></Script>
    <Script
      id="google-analytics"
      dangerouslySetInnerHTML={{
        __html: `
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());

          gtag('config', '${ga_id}');
        `,
      }}
    ></Script>
  </>
);
export default GoogleAnalytics;