<template>
	<div>
		<div class="columns">
			<div class="column">
				<label :for="id1" class="label">Password</label>
				<div class="control has-icons-left has-icons-right">
					<input
						:id="id1"
						:type="hasvisiblepassword ? 'text' : 'password'"
						v-model="value"
						@input="onInput"
						:class="'input'.concat(pristine ? '' : (valid ? ' is-success' : ' is-danger'))"
					>
					<svg class="icon is-left is-clickable has-fill-blue-dark" v-if="show_icon1" @click="hasvisiblepassword = !hasvisiblepassword">
						<use xlink:href="@/assets/images/icons/bds.svg#eye-g" v-if="hasvisiblepassword"></use>
						<use xlink:href="@/assets/images/icons/bds.svg#eye-hide-g" v-else></use>
					</svg>
					<svg class="icon is-left" v-else>
						<use xlink:href="@/assets/images/icons/bds.svg#password"></use>
					</svg>
					<svg class="icon is-right has-fill-green" v-if="!pristine && valid">
						<use xlink:href="@/assets/images/icons/bds.svg#check-bold-g"></use>
					</svg>
					<div class="icon is-right is-clickable" v-if="invalid">
						<b-tooltip
							animated
							multilined
							:delay="100"
							size="is-medium"
							type="is-danger"
							position="is-top"
							:label="errorMessage"
						>
							<svg class="image is-20x20 has-fill-red">
								<use xlink:href="@/assets/images/icons/bds.svg#info-bold-g"></use>
							</svg>
						</b-tooltip>
					</div>
				</div>
			</div>
		</div>

		<div class="mt-2" v-if="register">
			<label :for="id2" class="label">Confirm Password</label>
			<div class="control has-icons-left has-icons-right">
				<input
					:id="id2"
					:type="hasvisiblepassword ? 'text' : 'password'"
					v-model="value2"
					@input="onInput"
					:class="'input'.concat(pristine ? '' : (valid ? ' is-success' : ' is-danger'))"
				>
				<svg class="icon is-left is-clickable has-fill-blue-dark" v-if="show_icon2" @click="hasvisiblepassword = !hasvisiblepassword">
					<use xlink:href="@/assets/images/icons/bds.svg#eye-g" v-if="hasvisiblepassword"></use>
					<use xlink:href="@/assets/images/icons/bds.svg#eye-hide-g" v-else></use>
				</svg>
				<svg class="icon is-left" v-else>
					<use xlink:href="@/assets/images/icons/bds.svg#password"></use>
				</svg>
				<svg class="icon is-right has-fill-green" v-if="!pristine && valid">
					<use xlink:href="@/assets/images/icons/bds.svg#check-bold-g"></use>
				</svg>
			</div>
		</div>
	</div>
</template>

<script>
export default {
	props: {
		register: {
			type: Boolean
		}
	},
	data: () => ({
		value: '',
		value2: '',
		pristine: true,
		id1: Date.now() + Math.floor(Math.random()*10000 + 1),
		id2: Date.now() + Math.floor(Math.random()*10000 + 1),
		show_icon1: false,
		show_icon2: false,
		hasvisiblepassword: false,
	}),
	computed: {
		errorMessage() {
			if (!this.value) {
				return 'The password field is required'
			}
			const hasDigit = /\d/.test(this.value)
			const hasUpper = /[A-Z]/.test(this.value)
			const hasLower = /[a-z]/.test(this.value)
			const hasSpecial = /[^A-Za-z0-9]/.test(this.value)
			const hasLength = this.value.length >= 6
			if (!(hasDigit && hasUpper && hasLower && hasSpecial && hasLength)) {
				return `Password requires atleast
							1 Capital Letter,
							1 Small Letter,
							1 Special Character,
							1 Number and
							length should be greater than 6`
			}
			if (this.register && this.value !== this.value2) {
				return 'Password confirmation does not match'
			}
			return ''
		},
		valid() {
			return !this.errorMessage
		},
		invalid() {
			return !this.pristine && !this.valid
		},
	},
	methods: {
		onInput() {
			this.pristine = false
			this.show_icon1 = this.value == '' ? false : true
			this.show_icon2 = this.value2 == '' ? false : true
			let data = {
				value: this.value,
				value2: this.value2,
				validation: this.valid
			}
			this.$emit('input', data)
		},
	},
};
</script>

<style scoped>
.icon {
	pointer-events: all !important;
}
.is-20x20 {
	height: 18px;
	width: 18px;
}
</style>
