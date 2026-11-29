export default {
    layout: 'post.njk',
    tags: ['sak'],
    showTags: true,
    eleventyComputed: {
        permalink: (data) => {
        // Formats page.date (UTC) as YYYY-MM-DD
        const datePrefix = data.page.date.toISOString().split("T")[0];
        return `/klubbnytt/${datePrefix}-${data.page.fileSlug}/`;
        }
    },
    parent: {
        title: 'Klubbnytt',
        url: '/klubbnytt/'
    }
}