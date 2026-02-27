export type BlogPost = {
    slug: string;
    title: string;
    excerpt: string;
    content: string;
    date: string;
    author: string;
    image: string;
    category: string;
};

export const blogPosts: BlogPost[] = [
    {
        slug: 'art-of-hand-weaving',
        title: 'The Ancient Art of Hand Weaving',
        excerpt: 'Discover the rich history and intricate techniques behind our handmade textiles, passing down traditions through generations.',
        content: `
            <p>Hand weaving is one of the oldest crafts in human history, dating back to the Neolithic era. It is a method of textile production in which two distinct sets of yarns or threads are interlaced at right angles to form a fabric or cloth.</p>
            <p>At HandWeavely, we honor this tradition by collaborating with skilled artisans who have mastered these techniques over decades. Each piece tells a story of culture, patience, and artistic expression.</p>
            <h3>The Process</h3>
            <p>The process begins with selecting the finest natural fibers. Whether it's cotton, wool, or silk, the quality of the material dictates the feel and longevity of the final product. The yarns are then dyed using eco-friendly pigments before being warped onto the loom.</p>
            <p>The rhythm of the loom is a meditative sound, a heartbeat of creation. As the shuttle passes back and forth, patterns emerge—geometric shapes inspired by local architecture, or organic motifs drawn from nature.</p>
            <h3>Preserving Heritage</h3>
            <p>By supporting hand-woven products, you are not just buying a textile; you are helping to preserve a cultural heritage that is at risk of being lost to mass production. You are supporting livelihoods and sustainable practices that respect both people and the planet.</p>
        `,
        date: 'October 15, 2023',
        author: 'Sarah Ahmed',
        image: '/assets/blog/weaving-loom.jpg',
        category: 'Heritage'
    },
    {
        slug: 'caring-for-your-textiles',
        title: 'How to Care for Your Hand-Woven Textiles',
        excerpt: 'Simple tips to ensure your handmade rugs and throws last a lifetime while maintaining their beauty and softness.',
        content: `
            <p>Hand-woven textiles are durable, but they also require a little extra love to keep them looking their best. Here are some tips to help you care for your HandWeavely pieces.</p>
            <h3>Washing</h3>
            <p>We generally recommend spot cleaning for small stains. Use a mild detergent and cold water, and dab gently with a clean cloth. Do not rub, as this can damage the fibers.</p>
            <p>For a deeper clean, hand washing is preferred. Submerge the item in cool water with a gentle wool or silk wash. Rinse thoroughly but do not wring out the water. Instead, press the water out gently.</p>
            <h3>Drying</h3>
            <p>Always lay your textiles flat to dry. Hanging wet wool or cotton can cause it to stretch and lose its shape. Avoid direct sunlight, which can fade the natural dyes over time.</p>
            <h3>Storage</h3>
            <p>Store your textiles in a cool, dry place. If you're storing them for a long time, consider using a breathable cotton bag to protect them from dust and moths. Avoid plastic bags, which can trap moisture.</p>
        `,
        date: 'November 2, 2023',
        author: 'Maintenance Team',
        image: '/assets/blog/textile-care.jpg',
        category: 'Guides'
    },
    {
        slug: 'winter-collection-inspiration',
        title: 'Inspiration Behind the Winter Collection',
        excerpt: 'Warm tones, cozy textures, and patterns inspired by the desert sunset. A look into our latest design process.',
        content: `
            <p>Our Winter Collection is a celebration of warmth and comfort. As the days grow shorter and the nights cooler, we wanted to create pieces that invite you to slow down and cozy up.</p>
            <h3>Color Palette</h3>
            <p>We drew inspiration from the desert landscape at twilight. You'll find deep terracottas, burnt oranges, and sandy beiges, punctuated by touches of midnight blue and sage green.</p>
            <h3>Textures</h3>
            <p>Texture plays a huge role in this collection. We've incorporated chunky wool yarns and raised geometric patterns to add depth and tactile interest. These are pieces you'll want to touch.</p>
            <p>We hope this collection brings a sense of serenity and warmth to your home this season.</p>
        `,
        date: 'December 1, 2023',
        author: 'Design Studio',
        image: '/assets/blog/winter-moodboard.jpg',
        category: 'Design'
    }
];
