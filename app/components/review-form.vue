<script setup lang="ts">
import ReviewConfirmation from '~/components/review-confirmation.vue';

const emojis = ['sad', 'less-sad', 'mid', 'happy', 'very-happy']; // Add your emoji names
const emojiColors: {[key: string]: string} = {
  "sad": {color: 'red', text: 'Poor'},
  "less-sad": {color: 'orangered', text: 'Fair'},
  "mid": {color: '#D6D600', text: 'Satisfactory'},
  "happy": {color: 'lightgreen', text: 'Good'},
  "very-happy": {color: 'green', text: 'Very Good'},
}

const review = ref({
  content: '',
  selectedEmoji: '',
  isPublic: false,
  contactMe: false,
});

let submitted = ref(false);
let errorMessage = ref('');

const submitReview = async () => {
  //Usually we would have more validation here, but for simplicity we'll just check if the emoji is selected.
  if (review.value.selectedEmoji == ''){
    errorMessage.value = "Please select an emoji.";
    console.log("Please select an emoji.");
    return
  }
  else {
    errorMessage.value = '';

    try {
      // Call the API to save the review
      const response = await $fetch('/api/submit-review', {
        method: 'POST',
        body: review.value,
      });

      console.log('API response:', response);

      if (response.success) {
        submitted.value = true;
        console.log('Review submitted successfully');
      } else {
        errorMessage.value = 'Failed to save your review. Please try again.';
      }
    } catch (error) {
      errorMessage.value = 'An error occurred. Please try again.';
      console.error('Error submitting review:', error);
    }
  }
};
</script>

<template>
  <div v-if="!submitted">
    <h2>How did you feel about your experience?</h2>
    <p>Please let us know in the form below.</p>
    <transition>
      <p v-if="errorMessage" style="color: red;">{{errorMessage}}</p>
    </transition>
    <div class="review-emoji">
      <div
          v-for="(emoji, index) in emojis"
          :key="index"
          :style="{
            boxShadow: review.selectedEmoji === emoji ?
              `0 0 10px 3px ${emojiColors[emoji].color}` :
              'none',
            color: review.selectedEmoji === emoji ? `${emojiColors[emoji].color}` :
              'black'
          }"
          class="emoji-option"
          @click="review.selectedEmoji = emoji"
      >
        <img
            :src="`/assets/images/${emoji}.png`"
            :alt="emoji"
            class="emoji-image"
        />
        <p>{{emojiColors[emoji].text}}</p>
      </div>
    </div>
    <form class="review-form" @submit.prevent="submitReview">
      <div>
        <h2>Please tell us a bit more why you chose excellent?</h2>
        <textarea name="Text area" v-model="review.content" placeholder="Write your review here" required />
      </div>

      <div class="checkbox-group">
        <label class="checkbox-label">
          <input
              type="checkbox"
              v-model="review.isPublic"
              class="styled-checkbox"
          />
          <span class="checkbox-text">
        <strong>Make my review public</strong>
        <p>Your review will be visible to everyone.</p>
      </span>
        </label>

        <label class="checkbox-label">
          <input
              type="checkbox"
              v-model="review.contactMe"
              class="styled-checkbox"
          />
          <span class="checkbox-text">
        <strong>I want to be contacted</strong>
        <p>We may contact you for follow-up questions.</p>
      </span>
        </label>

        <label class="checkbox-label">
          <input
              type="checkbox"
              class="styled-checkbox"
              required
          />
          <span class="checkbox-text">
        <strong>I have read the privacy policy</strong>
        <p>You must accept the privacy policy to submit.</p>
      </span>
        </label>
      </div>

      <button id="review-button" type="submit">Send feedback</button>
    </form>
  </div>

  <!-- Confirmation component -->
  <ReviewConfirmation
      v-else
      :review="review"
      @back="submitted = false"
  />
</template>

<style scoped>
textarea {
  width: 100%;
  height: 200px;
  resize: none;
  padding: 15px;
  border-radius: 10px;
  border: 1px solid #ccc;
  box-sizing: border-box;
}
#review-button {
  width: 120px;
  height: 60px;
  background-color: blue;
  color: white;
  padding: 10px;
  border-radius: 10px;
  border: none;
  cursor: pointer;
  margin: 0 auto;
}
.review-form {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

/* Emoji styles */
.review-emoji {
  display: flex;
  justify-content: space-between;
  gap: 10px;
  align-items: center;
  margin: 25px 0;
}

.emoji-option {
  display: flex;
  flex-direction: column;
  align-items: center;
  cursor: pointer;
  padding: 20px;
  border-radius: 10px;
  background-color: #ffffff;
  border: 1px solid #ccc;
  min-width: 100px;
}

/* Checkbox styles */
.checkbox-group {
  margin: 20px 0;
  text-align: left;
}

.styled-checkbox {
  appearance: none; /* Remove default styling */
  -webkit-appearance: none;
  width: 18px;
  height: 18px;
  border: 1px solid #ccc;
  border-radius: 4px;
  outline: none;
  cursor: pointer;
  margin-right: 10px;
  position: relative;
  top: 2px;
}

.styled-checkbox:checked {
  background-color: #007BFF;
  border-color: #007BFF;
}

.styled-checkbox:checked::after {
  content: "✓";
  position: absolute;
  color: white;
  font-size: 12px;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}

.styled-checkbox:focus {
  box-shadow: 0 0 0 2px rgba(0, 123, 255, 0.25);
}

.checkbox-label {
  display: flex;
  align-items: flex-start;
  margin-bottom: 15px;
  cursor: pointer;
}

.checkbox-text {
  display: flex;
  flex-direction: column;
}

.checkbox-text strong {
  font-weight: bold;
  margin-bottom: 3px;
}

.checkbox-text p {
  color: #666;
  font-size: 14px;
  margin: 0;
}

.v-enter-active,
.v-leave-active {
  transition: opacity 0.5s ease;
}

.v-enter-from,
.v-leave-to {
  opacity: 0;
}
</style>