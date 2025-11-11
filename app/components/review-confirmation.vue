<template>
  <div class="confirmation-container">
    <h1>Thank You for Your Review!</h1>
    <p>Your review has been submitted successfully.</p>

    <div class="confirmation-details">
      <div class="review-content">
        <div class="emoji-content">
          <img
              :src="`/assets/images/${review.selectedEmoji}.png`"
              :alt="review.selectedEmoji"
              class="review-emoji"
          />
          <div class="review-text">
            {{ review.content }}
          </div>
        </div>
      </div>

      <div class="confirmation-items">
        <div v-if="review.isPublic" class="confirmation-item">
          <span class="checkmark">✓</span>
          <p>Your review will be public.</p>
        </div>
        <div v-if="review.contactMe" class="confirmation-item">
          <span class="checkmark">✓</span>
          <p>Yoga Studio will contact you soon.</p>
        </div>
      </div>
    </div>

    <button @click="$emit('back')" class="back-button">Done</button>
  </div>
</template>

<script setup>
defineProps({
  review: {
    type: Object,
    required: true,
  },
});

defineEmits(['back']);
</script>

<style scoped>
.confirmation-container {
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
  text-align: center;
}

.confirmation-details {
  text-align: left;
  margin: 20px 0;
  background-color: white;
  padding: 20px;
  border-radius: 8px;
}

.review-content {
  border: 1px solid #ccc;
  border-radius: 8px;
  padding: 25px;
  margin-bottom: 20px;
  box-sizing: border-box;
}

.emoji-content {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 10px;
}

.review-emoji {
  flex-shrink: 0;
}

.review-text {
  word-break: break-word;
}

.confirmation-items {
  margin-top: 15px;
}

.confirmation-item {
  display: flex;
  align-items: flex-start;
  margin: 10px 0;
  font-weight: bold;
}

.checkmark {
  font-weight: bold;
  margin: 10px 10px;
  font-size: 24px;
}

.back-button {
  background-color: #007BFF;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 16px;
}

.back-button:hover {
  background-color: #0056b3;
}
</style>
