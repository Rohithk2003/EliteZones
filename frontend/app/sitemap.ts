
import { MetadataRoute } from "next";


export default async function sitemap():Promise<MetadataRoute.Sitemap> {

//   async function getPosts() {
//     const query = `
//     *[_type == "post"] {
//       title,
//       slug,
//       publishedAt,
//       excerpt,
//       tags[]-> {
//         _id,
//         slug,
//         name
//       }
//     }
//     `;
//     const data = await client.fetch(query);
//     return data;
//   }

//   const posts: Post[] = await getPosts();

//   const postUrls = posts.map((post) => ({
//     url: `https://next-cms-blog-ce.vercel.app/${post.slug.current}`,
//     lastModified: new Date(post.publishedAt),
//   }))


  return [
    {
      url: `https://elitezones-rohithk2003-rohithk2003s-projects.vercel.app/ `,
      lastModified: new Date(),
    },
    {
      url: "https://elitezones-rohithk2003-rohithk2003s-projects.vercel.app/apartment",
      lastModified: new Date(),
    },

  ]
}