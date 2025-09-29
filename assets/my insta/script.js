document.addEventListener('DOMContentLoaded', () => {
    // Story scrolling on mobile (already handled by CSS, but good to have JS if more complex behavior is needed)
    const storiesSection = document.querySelector('.stories-section');
    if (storiesSection) {
        // Simple example: scroll to the beginning when loaded
        storiesSection.scrollLeft = 0;
    }

    // Post actions (like, comment icon, share, bookmark)
    document.querySelectorAll('.post-card').forEach(postCard => {
        const likeIcon = postCard.querySelector('.fa-heart');
        const bookmarkIcon = postCard.querySelector('.fa-bookmark');
        const likesSpan = postCard.querySelector('.post-likes span');
        const commentInput = postCard.querySelector('.add-comment input');
        const postButton = postCard.querySelector('.add-comment button');
        const commentsSection = postCard.querySelector('.post-comments');

        // Like functionality
        let isLiked = false;
        let currentLikes = parseInt(likesSpan.textContent.replace(/,/g, '').split(' ')[0]);

        likeIcon.addEventListener('click', () => {
            if (!isLiked) {
                likeIcon.classList.remove('far'); // outline heart
                likeIcon.classList.add('fas');    // solid heart
                likeIcon.style.color = 'red';
                currentLikes++;
            } else {
                likeIcon.classList.remove('fas');
                likeIcon.classList.add('far');
                likeIcon.style.color = '#262626'; // Default color
                currentLikes--;
            }
            isLiked = !isLiked;
            likesSpan.textContent = `${currentLikes.toLocaleString()} likes`;
        });

        // Bookmark functionality
        let isBookmarked = false;
        bookmarkIcon.addEventListener('click', () => {
            if (!isBookmarked) {
                bookmarkIcon.classList.remove('far'); // outline bookmark
                bookmarkIcon.classList.add('fas');    // solid bookmark
            } else {
                bookmarkIcon.classList.remove('fas');
                bookmarkIcon.classList.add('far');
            }
            isBookmarked = !isBookmarked;
        });

        // Add comment functionality
        postButton.addEventListener('click', () => {
            const commentText = commentInput.value.trim();
            if (commentText) {
                // Create a new comment element
                const newComment = document.createElement('div');
                newComment.classList.add('user-comment'); // You might want to add CSS for this class
                newComment.innerHTML = `<b>YourUsername</b> ${commentText}`;

                // Find where to insert the new comment
                // We'll insert it before the 'Add a comment' section, but after 'View all comments'
                const existingCommentsSpan = commentsSection.querySelector('span');
                if (existingCommentsSpan) {
                    commentsSection.insertBefore(newComment, existingCommentsSpan.nextSibling);
                } else {
                    // If no 'View all comments' span, just append to the comments section
                    commentsSection.prepend(newComment);
                }
                
                commentInput.value = ''; // Clear input field
                // Optional: Update "View all X comments" count
            }
        });

        // Enable posting comment with Enter key
        commentInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                postButton.click(); // Simulate click on the Post button
            }
        });
    });

    // Follow button functionality in sidebar suggestions
    document.querySelectorAll('.suggestion-item .follow-btn').forEach(followBtn => {
        let isFollowing = false;
        followBtn.addEventListener('click', () => {
            if (!isFollowing) {
                followBtn.textContent = 'Following';
                followBtn.style.color = '#262626'; // Change color to a less prominent one
                followBtn.style.fontWeight = 'normal'; // Less bold
            } else {
                followBtn.textContent = 'Follow';
                followBtn.style.color = '#0095f6';
                followBtn.style.fontWeight = '600';
            }
            isFollowing = !isFollowing;
        });
    });

    // Switch button functionality for profile summary
    const switchBtn = document.querySelector('.profile-summary .switch-btn');
    if (switchBtn) {
        switchBtn.addEventListener('click', () => {
            alert('Switch account functionality not implemented yet!');
            // In a real application, this would trigger a modal or redirect to an account switching page.
        });
    }

    // Placeholder for search box functionality
    const searchInput = document.querySelector('.search-box input');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            // console.log('Searching for:', e.target.value);
            // In a real app, this would trigger an AJAX call to a search API
            // and display search results.
        });
    }
});