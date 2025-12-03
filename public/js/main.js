// Cart functionality
document.addEventListener('DOMContentLoaded', () => {
    // Update cart count on page load
    updateCartCount();

    // Add to cart buttons
    document.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', async (e) => {
            e.preventDefault();
            const productId = button.getAttribute('data-product-id');
            const quantity = document.getElementById('quantity')?.value || 1;
            
            try {
                const response = await fetch('/cart/add', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({
                        productId,
                        quantity: parseInt(quantity)
                    })
                });

                const data = await response.json();
                
                if (data.success) {
                    updateCartCount(data.cartCount);
                    showNotification('Product added to cart!', 'success');
                } else {
                    showNotification(data.error || 'Failed to add product to cart', 'error');
                }
            } catch (error) {
                console.error('Error adding to cart:', error);
                showNotification('An error occurred. Please try again.', 'error');
            }
        });
    });

    // Update cart quantity
    document.querySelectorAll('.cart-quantity').forEach(input => {
        input.addEventListener('change', async (e) => {
            const productId = input.getAttribute('data-product-id');
            const quantity = parseInt(input.value);

            try {
                const response = await fetch('/cart/update', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({
                        productId,
                        quantity
                    })
                });

                const data = await response.json();
                
                if (data.success) {
                    location.reload(); // Reload to update totals
                } else {
                    showNotification(data.error || 'Failed to update cart', 'error');
                }
            } catch (error) {
                console.error('Error updating cart:', error);
                showNotification('An error occurred. Please try again.', 'error');
            }
        });
    });

    // Remove from cart
    document.querySelectorAll('.remove-from-cart').forEach(button => {
        button.addEventListener('click', async (e) => {
            const productId = button.getAttribute('data-product-id');

            try {
                const response = await fetch('/cart/remove', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({
                        productId
                    })
                });

                const data = await response.json();
                
                if (data.success) {
                    // Remove the row from the table
                    const row = button.closest('.cart-item');
                    if (row) {
                        row.remove();
                        // Reload to update totals
                        setTimeout(() => location.reload(), 500);
                    }
                } else {
                    showNotification(data.error || 'Failed to remove item', 'error');
                }
            } catch (error) {
                console.error('Error removing from cart:', error);
                showNotification('An error occurred. Please try again.', 'error');
            }
        });
    });

    // Checkout form
    const checkoutForm = document.getElementById('checkout-form');
    if (checkoutForm) {
        checkoutForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const formData = new FormData(checkoutForm);
            const data = {
                shippingAddress: formData.get('shippingAddress'),
                paymentMethod: formData.get('paymentMethod')
            };

            try {
                const response = await fetch('/cart/checkout', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(data)
                });

                const result = await response.json();
                
                if (result.success) {
                    showNotification('Order placed successfully!', 'success');
                    setTimeout(() => {
                        window.location.href = '/profile';
                    }, 2000);
                } else {
                    showNotification(result.error || 'Failed to place order', 'error');
                }
            } catch (error) {
                console.error('Error processing checkout:', error);
                showNotification('An error occurred. Please try again.', 'error');
            }
        });
    }
});

// Update cart count
async function updateCartCount(count) {
    const cartCountElement = document.getElementById('cart-count');
    if (cartCountElement) {
        if (count !== undefined) {
            cartCountElement.textContent = count;
        } else {
            // Fetch current cart count from session
            // This would require an API endpoint, for now just show 0 if not provided
            cartCountElement.textContent = cartCountElement.textContent || '0';
        }
    }
}

// Show notification
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existing = document.querySelector('.notification');
    if (existing) {
        existing.remove();
    }

    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem 1.5rem;
        background-color: ${type === 'success' ? '#28a745' : type === 'error' ? '#dc3545' : '#007bff'};
        color: white;
        border-radius: 4px;
        box-shadow: 0 2px 8px rgba(0,0,0,0.2);
        z-index: 1000;
        animation: slideIn 0.3s ease-out;
    `;

    document.body.appendChild(notification);

    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Reviews functionality
document.addEventListener('DOMContentLoaded', () => {
    const reviewsSection = document.getElementById('reviews-section');
    if (reviewsSection) {
        const productId = window.location.pathname.split('/').pop();
        loadReviews(productId);

        // Review form submission
        const reviewForm = document.getElementById('review-form');
        if (reviewForm) {
            reviewForm.addEventListener('submit', async (e) => {
                e.preventDefault();
                const formData = new FormData(reviewForm);
                const rating = formData.get('rating');
                const comment = formData.get('comment');

                if (!rating) {
                    showNotification('Please select a rating', 'error');
                    return;
                }

                try {
                    const response = await fetch(`/reviews/product/${productId}`, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                        },
                        body: JSON.stringify({ rating, comment })
                    });

                    const data = await response.json();
                    
                    if (data.success) {
                        showNotification('Review submitted successfully!', 'success');
                        reviewForm.reset();
                        document.getElementById('char-count').textContent = '0';
                        loadReviews(productId);
                    } else {
                        showNotification(data.error || 'Failed to submit review', 'error');
                    }
                } catch (error) {
                    console.error('Error submitting review:', error);
                    showNotification('An error occurred. Please try again.', 'error');
                }
            });

            // Character count for comment
            const commentField = document.getElementById('comment');
            const charCount = document.getElementById('char-count');
            if (commentField && charCount) {
                commentField.addEventListener('input', () => {
                    charCount.textContent = commentField.value.length;
                });
            }
        }

        // Delete review functionality
        reviewsSection.addEventListener('click', async (e) => {
            if (e.target.classList.contains('delete-review')) {
                const reviewId = e.target.getAttribute('data-review-id');
                if (confirm('Are you sure you want to delete this review?')) {
                    try {
                        const response = await fetch(`/reviews/${reviewId}`, {
                            method: 'DELETE'
                        });

                        const data = await response.json();
                        
                        if (data.success) {
                            showNotification('Review deleted successfully', 'success');
                            loadReviews(productId);
                        } else {
                            showNotification(data.error || 'Failed to delete review', 'error');
                        }
                    } catch (error) {
                        console.error('Error deleting review:', error);
                        showNotification('An error occurred. Please try again.', 'error');
                    }
                }
            }
        });
    }
});

// Load reviews for a product
async function loadReviews(productId) {
    const reviewsContainer = document.getElementById('reviews-container');
    if (!reviewsContainer) return;

    try {
        const response = await fetch(`/reviews/product/${productId}`);
        const data = await response.json();
        
        if (data.reviews && data.reviews.length > 0) {
            const averageRating = data.reviews.reduce((sum, review) => sum + review.rating, 0) / data.reviews.length;
            const userId = reviewsContainer.getAttribute('data-user-id') || null;
            
            reviewsContainer.innerHTML = `
                <div class="reviews-summary">
                    <div class="average-rating">
                        <span class="rating-value">${averageRating.toFixed(1)}</span>
                        <div class="stars">
                            ${generateStars(averageRating)}
                        </div>
                        <span class="review-count">(${data.reviews.length} ${data.reviews.length === 1 ? 'review' : 'reviews'})</span>
                    </div>
                </div>
                <div class="reviews-list">
                    ${data.reviews.map(review => `
                        <div class="review-item">
                            <div class="review-header">
                                <div class="reviewer-info">
                                    <strong>${review.profiles?.full_name || 'Anonymous'}</strong>
                                    <div class="stars">${generateStars(review.rating)}</div>
                                </div>
                                <div class="review-meta">
                                    <span class="review-date">${formatDate(review.created_at)}</span>
                                    ${userId && review.user_id === userId ? `
                                        <button class="btn btn-link btn-sm delete-review" data-review-id="${review.id}">Delete</button>
                                    ` : ''}
                                </div>
                            </div>
                            ${review.comment ? `<p class="review-comment">${escapeHtml(review.comment)}</p>` : ''}
                        </div>
                    `).join('')}
                </div>
            `;
        } else {
            reviewsContainer.innerHTML = '<p class="no-reviews">No reviews yet. Be the first to review this product!</p>';
        }
    } catch (error) {
        console.error('Error loading reviews:', error);
        reviewsContainer.innerHTML = '<p class="error-text">Failed to load reviews. Please try again later.</p>';
    }
}

// Generate star HTML
function generateStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
    
    let stars = '';
    for (let i = 0; i < fullStars; i++) {
        stars += '<span class="star filled">★</span>';
    }
    if (hasHalfStar) {
        stars += '<span class="star half">★</span>';
    }
    for (let i = 0; i < emptyStars; i++) {
        stars += '<span class="star">☆</span>';
    }
    return stars;
}

// Format date
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Newsletter form submission
document.addEventListener('DOMContentLoaded', () => {
    const newsletterForm = document.getElementById('newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const emailInput = newsletterForm.querySelector('.newsletter-input');
            const email = emailInput.value.trim();

            if (!email) {
                showNotification('Please enter your email address', 'error');
                return;
            }

            // Simple email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                showNotification('Please enter a valid email address', 'error');
                return;
            }

            try {
                // In a real application, you would send this to your backend
                // For now, we'll just show a success message
                showNotification('Thank you for subscribing! You will receive our latest updates.', 'success');
                emailInput.value = '';
            } catch (error) {
                console.error('Error subscribing to newsletter:', error);
                showNotification('An error occurred. Please try again later.', 'error');
            }
        });
    }
});

