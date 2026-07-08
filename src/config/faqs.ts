import { m } from '@/paraglide/messages'
import { config } from './config'
import { getDateTime } from '@/utilities/utils'

export const faqs = {
  aboutUabTheHack: [
    {
      question: m.what_is_uab_the_hack(),
      answer: m.what_is_uab_the_hack_description(),
    },
    {
      question: m.when_is_uab_the_hack(),
      answer: m.when_is_uab_the_hack_description({
        startDay: getDateTime(config.startDate).dayName,
        startMonth: getDateTime(config.startDate).monthName,
        startNumber: getDateTime(config.startDate).dayNumber,
        startTime: getDateTime(config.startDate).time,
        endDay: getDateTime(config.endDate).dayName,
        endMonth: getDateTime(config.endDate).monthName,
        endNumber: getDateTime(config.endDate).dayNumber,
        endTime: getDateTime(config.endDate).time,
      }),
    },
    {
      question: m.where_is_UAB_THE_HACK(),
      answer: m.where_is_uab_the_hack_description(),
    },
    {
      question: m.what_does_uab_the_hack_provide(),
      answer: m.what_does_uab_the_hack_provide_description(),
    },
    {
      question: m.what_if_i_have_any_dietary_restriction(),
      answer: m.what_if_i_have_any_dietary_restriction_description({
        phone: config.contacts[0].phone,
        name: config.contacts[0].name,
      }),
    },
  ],
  application: [
    {
      question: m.who_can_attend_the_event(),
      answer: m.who_can_attend_the_event_description(),
    },
    {
      question: m.what_if_i_am_not_student(),
      answer: m.what_if_i_am_not_student_description(),
    },
    {
      question: m.what_if_i_dont_have_a_programming_background(),
      answer: m.what_if_i_dont_have_a_programming_background_description(),
    },
    {
      question: m.what_can_i_build(),
      answer: m.what_can_i_build_description(),
    },
    {
      question: m.what_if_i_arrive_late_or_have_to_leave_before_finishing(),
      answer: m.what_if_i_arrive_late_or_have_to_leave_before_finishing_description(),
    },
  ],
  teams: [
    {
      question: m.what_is_the_max_team_size(),
      answer: m.what_is_the_max_team_size_description(),
    },
    {
      question: m.what_if_i_dont_have_a_team(),
      answer: m.what_if_i_dont_have_a_team_description(),
    },
    {
      question: m.can_i_change_my_team_during_the_hackathon(),
      answer: m.can_i_change_my_team_during_the_hackathon_description(),
    },
    {
      question: m.what_should_i_bring(),
      answer: m.what_should_i_bring_description(),
    },
  ],
}
