<template>
	<div>
		<div class="columns">
			<div class="column">
				<label :for="id" class="label">{{ register ? 'Username' : 'Username or Email' }}</label>
				<div class="control has-icons-left has-icons-right">
					<input
						:id="id"
						type="text"
						v-model="value"
						@input="onInput"
						:class="'input'.concat(pristine ? '' : (valid ? ' is-success' : ' is-danger'))"
					>
					<svg class="icon is-left">
						<use xlink:href="@/assets/images/icons/bds.svg#person-new-g" v-if="register"></use>
						<use xlink:href="@/assets/images/icons/bds.svg#person-g" v-else></use>
					</svg>
					<svg class="icon is-right has-fill-green" v-if="!pristine && valid">
						<use xlink:href="@/assets/images/icons/bds.svg#check-bold-g"></use>
					</svg>
					<div class="icon is-right is-clickable" v-if="invalid">
						<b-tooltip
							animated
							multilined
							:delay="100"
							size="is-small"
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
	</div>
</template>

<script>
export default {
	data: () => ({
		value: '',
		pristine: true,
		id: Date.now() + Math.floor(Math.random()*10000 + 1),
	}),
	props: {
		register: {
			type: Boolean
		}
	},
	computed: {
		fieldLabel() {
			return this.register ? 'username' : 'username/email'
		},
		errorMessage() {
			if (!this.value) {
				return `The ${this.fieldLabel} field is required`
			}
			if (this.value.length < 4) {
				return `The ${this.fieldLabel} field must be at least 4 characters`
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
			let data = {
				value: this.value,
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
