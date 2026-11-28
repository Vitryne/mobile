import type { StoreReviewsTabProps } from "@/Customer/Types/storeProfile";
import { colors } from "@/Shared/Styles/commonStyles";
import { formatRating } from "@/Shared/Utils/formatRating";
import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { Pressable, Text, View } from "react-native";
import { RatingStars } from "../RatingStars";
import { styles } from "./styles";

const INITIAL_VISIBLE = 3;

export function StoreReviewsTab({ summary, reviews }: StoreReviewsTabProps) {
  const [showAll, setShowAll] = useState(false);

  const visibleReviews = showAll ? reviews : reviews.slice(0, INITIAL_VISIBLE);
  const hasMore = !showAll && reviews.length > INITIAL_VISIBLE;

  return (
    <View style={styles.container}>
      <View style={styles.summary_card}>
        <View style={styles.summary_score}>
          <Text style={styles.summary_rating}>
            {formatRating(summary.rating)}
          </Text>

          <RatingStars rating={summary.rating} size={14} />

          <Text style={styles.summary_total}>{summary.total} avaliações</Text>
        </View>

        <View style={styles.distribution}>
          {summary.distribution.map((row) => (
            <View key={row.stars} style={styles.distribution_row}>
              <View style={styles.distribution_stars}>
                <Text style={styles.distribution_label}>{row.stars}</Text>
                <Ionicons name="star" size={10} color={colors.warning} />
              </View>

              <View style={styles.bar_track}>
                <View style={[styles.bar_fill, { width: `${row.percent}%` }]} />
              </View>

              <Text style={styles.distribution_percent}>{row.percent}%</Text>
            </View>
          ))}
        </View>
      </View>

      {visibleReviews.map((review) => (
        <View key={review.id} style={styles.review_card}>
          <View style={styles.review_header}>
            <View style={styles.avatar}>
              <Text style={styles.avatar_text}>{review.initials}</Text>
            </View>

            <View style={styles.review_author}>
              <Text style={styles.review_name} numberOfLines={1}>
                {review.name}
              </Text>
              <Text style={styles.review_time}>{review.time}</Text>
            </View>

            <View style={styles.review_rating}>
              <Text style={styles.review_rating_value}>
                {formatRating(review.rating)}
              </Text>
              <RatingStars rating={review.rating} size={11} />
            </View>
          </View>

          <Text style={styles.review_text}>{review.text}</Text>
        </View>
      ))}

      {hasMore ? (
        <Pressable
          style={styles.more_button}
          onPress={() => setShowAll(true)}
          accessibilityRole="button"
        >
          <Text style={styles.more_text}>Ver todas as avaliações</Text>
        </Pressable>
      ) : null}
    </View>
  );
}
