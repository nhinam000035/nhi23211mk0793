window.UnbxdSiteName = "ss-unbxd-aanz-bsr-stancash-dev35741741236250";
window.UnbxdApiKey = "bd0be42f86b292a839b2a9f4570c3141";
(function () {
  var ubx = document.createElement("script");
  ubx.type = "text/javascript";
  ubx.async = true;
  ubx.src = "//d21gpk1vhmjuf5.cloudfront.net/unbxdAnalytics.js";
  (
    document.getElementsByTagName("head")[0] ||
    document.getElementsByTagName("body")[0]
  ).appendChild(ubx);
})();


window.dataLayer = window.dataLayer || [];
function gtag() {
  dataLayer.push(arguments);
}

(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-M787Q7ZN');

//Google Consent Mode v2
gtag("consent", "update", {
  ad_storage: "granted",
  analytics_storage: "granted",
  ad_user_data: "granted",
  ad_personalization: "granted",
});

const getAppliedCoupon = (event) => {
  let coupon = "";
  const discount_list = event.data?.checkout?.discountApplications?.filter(
    (item) => item.type == "DISCOUNT_CODE"
  );
  // FIX: guard against undefined discount_list when no discounts are applied
  if (discount_list && discount_list.length > 0) {
    discount_list.forEach((discount) => {
      if (coupon == "") {
        coupon = discount.title;
      } else {
        coupon += ", " + discount.title;
      }
    });
  }
  return coupon;
};

//subscribe to events
analytics.subscribe("search_submitted", (event) => {
  window.dataLayer.push({
    event: "search",
    timestamp: event.timestamp,
    id: event.id,
    client_id: event.clientId,
    url: event.context.document.location.href,
    search_term: event.data?.searchResult?.query,
  });

  console.log("search", window.dataLayer);
});

analytics.subscribe("checkout_started", (event) => {
  const items = event?.data?.checkout?.lineItems.map((item, index) => {
    const variant = item.variant;
    return {
      item_id: item.id,
      item_name: item.title,
      index: index + 1,
      item_brand: item.variant?.product.vendor,
      item_list_id: "checkout",
      item_list_name: "Checkout Items",
      item_variant: variant?.title ?? variant?.product?.title,
      price: item.variant?.price?.amount,
      quantity: item.quantity || 1,
    };
  });
  window.dataLayer.push({
    event: "begin_checkout",
    timestamp: event.timestamp,
    id: event.id,
    token: event.data?.checkout?.token,
    client_id: event.clientId,
    ecommerce: {
      currency: event?.data?.checkout?.currencyCode || "AUD",
      value: event?.data?.checkout?.totalPrice?.amount,
      items: items,
      coupon: getAppliedCoupon(event),
    },
    email: event.data?.checkout?.email,
    phone: event.data?.checkout?.phone,
    first_name: event.data?.checkout?.shippingAddress?.firstName,
    last_name: event.data?.checkout?.shippingAddress?.lastName,
    address1: event.data?.checkout?.shippingAddress?.address1,
    address2: event.data?.checkout?.shippingAddress?.address2,
    city: event.data?.checkout?.shippingAddress?.city,
    country: event.data?.checkout?.shippingAddress?.country,
    countryCode: event.data?.checkout?.shippingAddress?.countryCode,
    province: event.data?.checkout?.shippingAddress?.province,
    provinceCode: event.data?.checkout?.shippingAddress?.provinceCode,
    zip: event.data?.checkout?.shippingAddress?.zip,
    orderId: event.data?.checkout?.order?.id,
    currency: event.data?.checkout?.currencyCode,
    subtotal: event.data?.checkout?.subtotalPrice?.amount,
    shipping: event.data?.checkout?.shippingLine?.price?.amount,
    value: event.data?.checkout?.totalPrice?.amount,
    tax: event.data?.checkout?.totalTax?.amount,
    items: items,
  });

  console.log("begin_checkout", window.dataLayer);
  console.log(event);
});

analytics.subscribe("checkout_completed", (event) => {
  const items = event?.data?.checkout?.lineItems.map((item, index) => {
    const variant = item.variant;
    return {
      item_id: item.id,
      item_name: item.title,
      index: index + 1,
      item_brand: item.variant?.product.vendor,
      item_list_id: "checkout",
      item_list_name: "Checkout Items",
      item_variant: variant && variant.title ? variant.title : "",
      price: item.variant?.price?.amount,
      quantity: item.quantity || 1,
    };
  });
  window.dataLayer.push({
    event: "purchase",
    timestamp: event.timestamp,
    id: event.id,
    token: event.data?.checkout?.token,
    client_id: event.clientId,
    ecommerce: {
      currency: event.data?.checkout?.currencyCode,
      value: parseFloat(event.data?.checkout?.totalPrice?.amount),
      payment_type:
        event?.data?.checkout?.transactions?.[0]?.paymentMethod?.type,
      shipping: event.data?.checkout?.shippingLine?.price?.amount,
      affiliation: "",
      transaction_id: event?.data?.checkout?.order?.id,
      coupon: getAppliedCoupon(event),
      items: items,
    },
    email: event.data?.checkout?.email,
    phone: event.data?.checkout?.phone,
    first_name: event.data?.checkout?.shippingAddress?.firstName,
    last_name: event.data?.checkout?.shippingAddress?.lastName,
    address1: event.data?.checkout?.shippingAddress?.address1,
    address2: event.data?.checkout?.shippingAddress?.address2,
    city: event.data?.checkout?.shippingAddress?.city,
    country: event.data?.checkout?.shippingAddress?.country,
    countryCode: event.data?.checkout?.shippingAddress?.countryCode,
    province: event.data?.checkout?.shippingAddress?.province,
    provinceCode: event.data?.checkout?.shippingAddress?.provinceCode,
    zip: event.data?.checkout?.shippingAddress?.zip,
    orderId: event.data?.checkout?.order?.id,
    currency: event.data?.checkout?.currencyCode,
    subtotal: event.data?.checkout?.subtotalPrice?.amount,
    shipping: event.data?.checkout?.shippingLine?.price?.amount,
    value: event.data?.checkout?.totalPrice?.amount,
    tax: event.data?.checkout?.totalTax?.amount,
    items: items,
  });

  // FIX: use == (comparison) instead of = (assignment)
  const discount_list = event.data?.checkout?.discountApplications?.filter(
    (item) => item.type == "DISCOUNT_CODE"
  );
  // FIX: guard against undefined discount_list when no discounts are applied
  if (discount_list && discount_list.length > 0) {
    discount_list.forEach((discount) => {
      const coupon_data = {
        event: "checkout_coupon",
        timestamp: event.timestamp,
        id: event.id,
        token: event.data?.checkout?.token,
        url: event.context.document.location.href,
        client_id: event.clientId,
        coupon_code: discount.title,
      };
      window.dataLayer.push(coupon_data);
      console.log("checkout_coupon", window.dataLayer);
    });
  }

  const unxPayload = event?.data?.checkout?.lineItems.map((item) => ({
    pid: item.variant?.product?.id,
    variantId: item.variant?.id,
    qty: item.quantity,
    price: item.variant?.price?.amount
  }));
  
  // FIX: pass numeric 3000 instead of string "3000"
  setTimeout(() => {
    if (window.Unbxd && typeof window.Unbxd.track === "function") {
      window.Unbxd.trackMultiple("order", unxPayload);
    } else {
      console.error("unbxdAnalytics.js is not loaded!");
    }
  }, 3000);
  
  console.log("purchase", window.dataLayer);
  console.log(event);
});

analytics.subscribe("checkout_shipping_info_submitted", (event) => {
  const items = event?.data?.checkout?.lineItems.map((item, index) => {
    const variant = item.variant;
    return {
      item_id: item.id,
      item_name: item.title,
      index: index + 1,
      item_brand: item.variant?.product.vendor,
      item_list_id: "checkout",
      item_list_name: "Checkout Items",
      item_variant: variant && variant.title ? variant.title : "",
      price: item.variant?.price?.amount,
      quantity: item.quantity || 1,
    };
  });
  window.dataLayer.push({
    event: "add_shipping_info",
    timestamp: event.timestamp,
    id: event.id,
    token: event.data?.checkout?.token,
    client_id: event.clientId,
    ecommerce: {
      coupon: getAppliedCoupon(event),
      currency: event?.data?.checkout?.totalPrice?.currencyCode,
      value: parseFloat(event?.data?.checkout?.totalPrice?.amount),
      payment_type:
        event?.data?.checkout?.transactions?.[0]?.paymentMethod?.type,
      shipping_tier:
        event?.data?.checkout?.delivery?.selectedDeliveryOptions?.[0]?.title ||
        "Standard",
      items: items,
    },
    email: event.data?.checkout?.email,
    phone: event.data?.checkout?.phone,
    first_name: event.data?.checkout?.shippingAddress?.firstName,
    last_name: event.data?.checkout?.shippingAddress?.lastName,
    address1: event.data?.checkout?.shippingAddress?.address1,
    address2: event.data?.checkout?.shippingAddress?.address2,
    city: event.data?.checkout?.shippingAddress?.city,
    country: event.data?.checkout?.shippingAddress?.country,
    countryCode: event.data?.checkout?.shippingAddress?.countryCode,
    province: event.data?.checkout?.shippingAddress?.province,
    provinceCode: event.data?.checkout?.shippingAddress?.provinceCode,
    zip: event.data?.checkout?.shippingAddress?.zip,
    orderId: event.data?.checkout?.order?.id,
    currency: event.data?.checkout?.currencyCode,
    subtotal: event.data?.checkout?.subtotalPrice?.amount,
    shipping: event.data?.checkout?.shippingLine?.price?.amount,
    value: event.data?.checkout?.totalPrice?.amount,
    tax: event.data?.checkout?.totalTax?.amount,
    items: items,
  });
  console.log("add_shipping_info", window.dataLayer);
  console.log(event);
});

analytics.subscribe("payment_info_submitted", (event) => {
  const items = event?.data?.checkout?.lineItems.map((item, index) => {
    const variant = item.variant;
    return {
      item_id: item.id,
      item_name: item.title,
      index: index + 1,
      item_brand: item.variant?.product.vendor,
      item_list_id: "checkout",
      item_list_name: "Checkout Items",
      item_variant: variant && variant.title ? variant.title : "",
      price: item.variant?.price?.amount,
      quantity: item.quantity || 1,
    };
  });
  window.dataLayer.push({
    event: "add_payment_info",
    timestamp: event.timestamp,
    id: event.id,
    token: event.data?.checkout?.token,
    client_id: event.clientId,
    ecommerce: {
      currency: event.data?.checkout?.currencyCode,
      value: parseFloat(event.data?.checkout?.totalPrice?.amount),
      payment_type:
        event?.data?.checkout?.transactions?.[0]?.paymentMethod?.type,
      items: items,
      coupon: getAppliedCoupon(event),
    },
    email: event.data?.checkout?.email,
    phone: event.data?.checkout?.phone,
    first_name: event.data?.checkout?.shippingAddress?.firstName,
    last_name: event.data?.checkout?.shippingAddress?.lastName,
    address1: event.data?.checkout?.shippingAddress?.address1,
    address2: event.data?.checkout?.shippingAddress?.address2,
    city: event.data?.checkout?.shippingAddress?.city,
    country: event.data?.checkout?.shippingAddress?.country,
    countryCode: event.data?.checkout?.shippingAddress?.countryCode,
    province: event.data?.checkout?.shippingAddress?.province,
    provinceCode: event.data?.checkout?.shippingAddress?.provinceCode,
    zip: event.data?.checkout?.shippingAddress?.zip,
    orderId: event.data?.checkout?.order?.id,
    currency: event.data?.checkout?.currencyCode,
    subtotal: event.data?.checkout?.subtotalPrice?.amount,
    shipping: event.data?.checkout?.shippingLine?.price?.amount,
    value: event.data?.checkout?.totalPrice?.amount,
    tax: event.data?.checkout?.totalTax?.amount,
    items: items,
  });
  console.log("add_payment_info", window.dataLayer);
  console.log(event);
});

analytics.subscribe("checkout_address_info_submitted", (event) => {
  const items = event?.data?.checkout?.lineItems.map((item, index) => {
    const variant = item.variant;
    return {
      item_id: item.id,
      item_name: item.title,
      index: index + 1,
      item_brand: item.variant?.product.vendor,
      item_list_id: "checkout",
      item_list_name: "Checkout Items",
      item_variant: variant && variant.title ? variant.title : "",
      price: item.variant?.price?.amount,
      quantity: item.quantity || 1,
    };
  });
  window.dataLayer.push({
    event: "add_contact_info",
    timestamp: event.timestamp,
    id: event.id,
    token: event.data?.checkout?.token,
    url: event.context.document.location.href,
    client_id: event.clientId,
    email: event.data?.checkout?.email,
    phone: event.data?.checkout?.phone,
    first_name: event.data?.checkout?.shippingAddress?.firstName,
    last_name: event.data?.checkout?.shippingAddress?.lastName,
    address1: event.data?.checkout?.shippingAddress?.address1,
    address2: event.data?.checkout?.shippingAddress?.address2,
    city: event.data?.checkout?.shippingAddress?.city,
    country: event.data?.checkout?.shippingAddress?.country,
    countryCode: event.data?.checkout?.shippingAddress?.countryCode,
    province: event.data?.checkout?.shippingAddress?.province,
    provinceCode: event.data?.checkout?.shippingAddress?.provinceCode,
    zip: event.data?.checkout?.shippingAddress?.zip,
    orderId: event.data?.checkout?.order?.id,
    currency: event.data?.checkout?.currencyCode,
    subtotal: event.data?.checkout?.subtotalPrice?.amount,
    shipping: event.data?.checkout?.shippingLine?.price?.amount,
    value: event.data?.checkout?.totalPrice?.amount,
    tax: event.data?.checkout?.totalTax?.amount,
    items: items,
  });
  console.log("add_contact_info", window.dataLayer);
  console.log(event);
});

analytics.subscribe("product_removed_from_cart", (event) => {
  window.dataLayer.push({
    event: "remove_from_cart",
    timestamp: event.timestamp,
    id: event.id,
    client_id: event.clientId,
    url: event.context.document.location.href,
    ecommerce: {
      currency: event.data?.cartLine?.cost?.totalAmount?.currencyCode || "AUD",
      value: event.data?.cartLine?.cost?.totalAmount?.amount,
      items: [
        {
          item_name: event.data?.cartLine?.merchandise?.product?.title,
          item_id:
            event.data?.cartLine?.merchandise?.sku ||
            event.data?.cartLine?.merchandise?.id,
          price: parseFloat(event.data?.cartLine?.merchandise?.price?.amount),
          item_brand: event.data?.cartLine?.merchandise?.product?.vendor,
          item_category: event.data?.cartLine?.merchandise?.product?.type || "",
          item_category2: "",
          item_category3: "",
          item_variant: event.data?.cartLine?.merchandise?.product?.title,
          quantity: event.data?.cartLine?.quantity,
        },
      ],
    },
    price: event.data?.cartLine?.merchandise?.price?.amount,
    currency: event.data?.cartLine?.merchandise?.id,
    product_title: event.data?.cartLine?.merchandise?.product?.title,
    quantity: event.data?.cartLine?.quantity,
    total_cost: event.data?.cartLine?.cost?.totalAmount?.amount,
    items: [event.data?.cartLine?.merchandise],
  });

  console.log("remove_from_cart", window.dataLayer);
});

analytics.subscribe("product_added_to_cart", (event) => {
  window.dataLayer.push({
    event: "add_to_cart",
    timestamp: event.timestamp,
    id: event.id,
    client_id: event.clientId,
    ecommerce: {
      url: event.context.document.location.href,
      currency: event.data?.cartLine?.cost?.totalAmount?.currencyCode || "AUD",
      value: event.data?.cartLine?.cost?.totalAmount?.amount,
      items: [
        {
          item_name: event.data?.cartLine?.merchandise?.product?.title,
          item_id:
            event.data?.cartLine?.merchandise?.sku ||
            event.data?.cartLine?.merchandise?.id,
          price: parseFloat(event.data?.cartLine?.merchandise?.price?.amount),
          item_brand: event.data?.cartLine?.merchandise?.product?.vendor,
          item_category: event.data?.cartLine?.merchandise?.product?.type || "",
          item_category2: "",
          item_category3: "",
          item_variant: event.data?.cartLine?.merchandise?.product?.title,
          quantity: event.data?.cartLine?.quantity,
        },
      ],
    },
    price: event.data?.cartLine?.merchandise?.price?.amount,
    currency: event.data?.cartLine?.merchandise?.id,
    product_title: event.data?.cartLine?.merchandise?.product?.title,
    quantity: event.data?.cartLine?.quantity,
    total_cost: event.data?.cartLine?.cost?.totalAmount?.amount,
    items: [event.data?.cartLine?.merchandise],
  });

  console.log("add_to_cart", window.dataLayer);
});

analytics.subscribe("product_viewed", (event) => {
  window.dataLayer.push({
    event: "view_item",
    timestamp: event.timestamp,
    id: event.id,
    client_id: event.clientId,
    product_name: event.data?.productVariant?.product?.title,
    ecommerce: {
      currency: event.data?.productVariant?.price?.currencyCode || "AUD",
      value: parseFloat(event.data?.productVariant?.price?.amount),      
      items: [
        {
          item_name: event.data?.productVariant?.product?.title,
          item_id:
            event.data?.productVariant?.sku || event.data?.productVariant?.id,
          price: parseFloat(event.data?.productVariant?.price?.amount),
          item_brand: event.data?.productVariant?.product?.vendor,
          item_category: event.data?.productVariant?.product?.type || "",
          item_category2: "",
          item_category3: "",
          item_variant: event.data?.productVariant?.title,
          quantity: 1,
        },
      ],
    }
  });

  console.log("view_item", window.dataLayer);
});

analytics.subscribe("cart_viewed", (event) => {
  const cart = event.data.cart;
  const items = event?.data?.cart?.lines.map((item) => {
    return {
      item_name: item?.merchandise?.product?.title,
      item_id: item?.merchandise?.sku || item?.merchandise?.id,
      price: parseFloat(item?.merchandise?.price?.amount),
      item_brand: item?.merchandise?.product?.vendor,
      item_category: item?.merchandise?.product?.type || "",
      item_category2: "",
      item_category3: "",
      item_variant: item?.merchandise?.title,
      quantity: item?.quantity,
    };
  });
  window.dataLayer.push({
    event: "view_cart",
    timestamp: event.timestamp,
    id: event.id,
    client_id: event.clientId,
    url: event.context.document.location.href,
    ecommerce: {
      currency: event?.data?.cart?.cost?.totalAmount?.currencyCode,
      value: event?.data?.cart?.cost?.totalAmount?.amount,
      items: items,
    },
    total_cost: event.data?.cart?.cost?.totalAmount?.amount,
    quantity: event.data?.cart?.totalQuantity,
    cart_id: event.data?.cart?.id,
    items: event.data?.cart?.lines,
  });

  console.log("view_cart", window.dataLayer);
});

analytics.subscribe("page_viewed", (event) => {  
  window.dataLayer.push({
    event: "page_view",
    timestamp: event.timestamp,
    id: event.id,
    client_id: event.clientId,
    page_location: window.location.href,
    page_title: document.title
  });
  console.log("page_view", window.dataLayer);
});
