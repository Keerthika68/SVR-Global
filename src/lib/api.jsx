// lib/api.jsx
export async function getAllServices() {
  let services = [];

  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_URL}/api/webpage/list?webpage_type=service&domain_name=svrglobalsolutions.com`,
      { cache: "no-store" }
    );
    if (!res.ok) throw new Error("Failed to fetch services");

    const data = await res.json();
    services = data?.data || [];
  } catch (error) {
    console.error("Error fetching services:", error.message);
  } finally {
    // optional: log, metrics, or fallback
    return services;
  }
}

// serviceDeatails
export async function getServiceBySlug(slug) {
  try {
    const res = await fetch(
      //`${process.env.NEXT_PUBLIC_API_BASE_URL}/api/webpage/view/service/${slug}?domain_name=SVRGlobalSolutions.com`,
      `${process.env.NEXT_PUBLIC_BASE_URL}/api/webpage/view/service/${slug}?domain_name=SVRGlobalSolutions.com`,
      { next: { revalidate: 60 } }
    );

    if (!res.ok) {
      throw new Error(`Failed to fetch service with slug: ${slug}`);
    }

    return await res.json();
  } catch (error) {
    console.error("API error in getServiceBySlug:", error);
    throw error;
  }
}

//Blog listing

export async function getBlogs({ page = 1, perPage = 4 } = {}) {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_URL}/api/webpage/list?page=${page}&per_page=${perPage}&webpage_type=blog&domain_name=SVRGlobalSolutions.com`
    );
    if (!res.ok) {
      throw new Error("Failed to fetch blog data");
    }
    const data = await res.json();
    return data?.data || [];
  } catch (error) {
    console.error("Error fetching blogs:", error);
    return [];
  }
}


//blog details
export async function getBlogBySlug(slug) {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_URL}/api/webpage/view/blog/${slug}?domain_name=SVRGlobalSolutions.com`,
      { next: { revalidate: 60 } }
    );

    if (!res.ok) {
      throw new Error(`Failed to fetch service with slug: ${slug}`);
    }

    return await res.json();
  } catch (error) {
    console.error("API error in getServiceBySlug:", error);
    throw error;
  }
}
